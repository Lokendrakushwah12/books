// Links the first use of each glossary term on a page to its definition, as <Term def href>. Reads the book's own
// glossary (content/<book>/glossary/*.mdx, a `- **Term:** def` list or a `| Term | def |` table), so every book gets
// it with no per-book code. On the glossary page itself it gives each entry an id to link to.
import fs from "node:fs"
import path from "node:path"

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
const books = new Map()

/** Terms as { name, rx, def, id }. "ACI (agent-computer interface)" gives both forms; "Capability (CaMeL)" is a
 *  term in one narrow sense, so it's skipped; "Commit log / WAL" gives both sides. */
function parse(src) {
  const rows = []
  for (const line of src.split("\n")) {
    const m = line.match(/^- \*\*(.+?):?\*\*:?\s*(.+)$/) ?? line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/)
    if (m && m[1] !== "Term" && !/^-+$/.test(m[1])) rows.push({ term: m[1].trim(), def: m[2].trim() })
  }
  return rows
}

function forms(term) {
  const paren = term.match(/^(.+?)\s*\((.+)\)$/)
  if (paren) return /^[A-Z0-9.]{2,}$/.test(paren[1]) ? [paren[1], paren[2]] : []
  return term.split(/\s+\/\s+/)
}

function load(root, book) {
  if (books.has(book)) return books.get(book)
  const dir = path.join(root, "content", book, "glossary")
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")) : []
  if (!files.length) return books.set(book, null).get(book)
  const sections = JSON.parse(fs.readFileSync(path.join(root, "books", book, "sections.json"), "utf8"))
  const href = `/${book}/glossary/${sections.glossary[0].slug}`
  const pages = fs.readdirSync(path.join(root, "content", book), { recursive: true }).filter((f) => String(f).endsWith(".mdx") && !String(f).startsWith("glossary"))
    .map((f) => fs.readFileSync(path.join(root, "content", book, String(f)), "utf8"))
  const entries = []
  for (const { term, def } of parse(files.map((f) => fs.readFileSync(path.join(dir, f), "utf8")).join("\n"))) {
    for (const name of forms(term)) {
      if (name.length < 3) continue
      const cased = /[A-Z].*[A-Z]|^[A-Z]{2}/.test(name) // acronyms and CamelCase match exactly; plain words ignore case
      const rx = new RegExp(`(?<![\\w-])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:e?s)?(?![\\w-])`, cased ? "" : "i")
      // ponytail: a term on over half the pages is the book's own subject (agent, tool, server); linking it everywhere is noise
      if (pages.filter((p) => rx.test(p)).length > pages.length / 2) continue
      entries.push({ name, rx, def: def.replace(/\*\*|`/g, ""), id: slug(term) })
    }
  }
  entries.sort((a, b) => b.name.length - a.name.length) // "context window" before "context"
  return books.set(book, { entries, href }).get(book)
}

const SKIP = new Set(["heading", "link", "linkReference", "inlineCode", "code", "mdxjsEsm", "mdxFlowExpression", "mdxTextExpression"])

function link(node, g, used) {
  if (!node.children) return
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i]
    if (SKIP.has(child.type) || (child.type?.startsWith("mdxJsx") && child.name === "Term")) continue
    if (child.type !== "text") { link(child, g, used); continue }
    let best = null
    for (const e of g.entries) {
      if (used.has(e.id)) continue
      const m = e.rx.exec(child.value)
      if (m && (!best || m.index < best.m.index)) best = { e, m }
    }
    if (!best) continue
    used.add(best.e.id)
    const { m, e } = best, v = child.value
    const term = {
      type: "mdxJsxTextElement", name: "Term", children: [{ type: "text", value: m[0] }],
      attributes: [{ type: "mdxJsxAttribute", name: "def", value: e.def }, { type: "mdxJsxAttribute", name: "href", value: `${g.href}#${e.id}` }],
    }
    const after = { type: "text", value: v.slice(m.index + m[0].length) }
    node.children.splice(i, 1, ...(m.index ? [{ type: "text", value: v.slice(0, m.index) }] : []), term, after)
    i += m.index ? 1 : 0 // continue from `after`
  }
}

/** On the glossary page: an id on each entry (list item or table row), named from its term. */
function anchor(node) {
  for (const child of node.children ?? []) {
    const first = child.type === "listItem" ? child.children?.[0]?.children?.[0] : child.type === "tableRow" ? child.children?.[0] : null
    const text = first ? (first.children ?? []).map((c) => c.value ?? "").join("") : ""
    if (text && text !== "Term") (child.data ??= {}).hProperties = { id: slug(text.replace(/:$/, "")) }
    anchor(child)
  }
}

export default function remarkGlossary() {
  return (tree, file) => {
    const p = file.path ?? file.history?.[0] ?? ""
    const m = p.match(/^(.*)[\\/]content[\\/]([^\\/]+)[\\/]([^\\/]+)[\\/]/)
    if (!m) return
    const [, root, book, chapter] = m
    if (chapter === "glossary") return anchor(tree)
    if (chapter === "references") return
    const g = load(root, book)
    if (g) link(tree, g, new Set())
  }
}
