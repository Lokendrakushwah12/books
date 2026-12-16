import type { NextConfig } from "next"
import createMDX from "@next/mdx"
import { fileURLToPath } from "node:url"

// plugins as module paths: Turbopack passes them across processes, so they must be strings
const glossary = fileURLToPath(new URL("./lib/remark-glossary.mjs", import.meta.url))
const withMDX = createMDX({ options: { remarkPlugins: ["remark-gfm", glossary] } })

const nextConfig: NextConfig = { pageExtensions: ["ts", "tsx", "mdx"] }

export default withMDX(nextConfig)
