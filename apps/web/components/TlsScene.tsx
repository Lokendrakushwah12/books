"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "tls-step-by-step", title: "Two strangers", added: "A browser wants to talk to a server it has never met, over a network anyone can listen to.", fixes: [], cost: "Nothing is agreed and nobody has proved anything." },
  { slug: "tls-step-by-step", title: "Client hello", added: "The browser sends the ciphers it supports, a random value, the site's name and a fresh key share.", fixes: [], cost: "This first message isn't secret. A listener normally sees the site's name." },
  { slug: "tls-step-by-step", title: "Server hello", added: "The server picks a cipher and sends its own fresh key share. Both sides can now work out the same keys.", fixes: ["Shared keys"], cost: "The keys are shared with somebody. The browser doesn't know who yet." },
  { slug: "tls-step-by-step", title: "Certificate", added: "From here on, everything is encrypted. The server sends a certificate that ties its name to a public key.", fixes: [], cost: "Anyone can copy a certificate, so holding one proves nothing." },
  { slug: "tls-step-by-step", title: "Certificate verify", added: "The server signs the whole conversation so far with its private key, key shares included.", fixes: ["Right server"], cost: "It is only as good as the authorities the browser trusts." },
  { slug: "tls-step-by-step", title: "Finished, both ways", added: "Each side sends a check over the whole conversation. If the server's check passes, the browser sends its own, with the first request right behind.", fixes: ["Nothing changed"], cost: "One round trip before the first request." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "browser", x: 20, y: 200, label: "Browser", since: 0 },
    { id: "server", x: 700, y: 200, label: "Server", since: 0 },
  ]
  if (k >= 1) b.push({ id: "hello1", x: 360, y: 20, w: 170, label: "Client hello", sub: "name, key share", since: 1 })
  if (k >= 2) b.push(
    { id: "hello2", x: 360, y: 86, w: 170, label: "Server hello", sub: "cipher, key share", since: 2 },
    { id: "keys1", x: 20, y: 330, label: "Keys", sub: "worked out here", since: 2 },
    { id: "keys2", x: 700, y: 330, label: "Same keys", sub: "and here", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "cert", x: 360, y: 172, w: 170, label: "Certificate", sub: "name + public key", since: 3 },
    { id: "roots", x: 20, y: 70, label: "Trusted list", sub: "authorities", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "verify", x: 360, y: 236, w: 170, label: "Certificate verify", sub: "signs all of it", since: 4 },
    { id: "priv", x: 700, y: 70, label: "Private key", sub: "never leaves", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "fin1", x: 360, y: 300, w: 170, label: "Server finished", sub: "check over it all", since: 5 },
    { id: "fin2", x: 360, y: 364, w: 170, label: "Browser finished", sub: "+ first request", since: 5 },
  )
  return b
}

function frames(k: number): Frame[] {
  return k >= 3 ? [{ id: "sealed", x: 262, y: 122, w: 196, h: k >= 5 ? 276 : k >= 4 ? 148 : 84, label: "encrypted", since: 3 }] : []
}

function wires(k: number): Wire[] {
  const w: Wire[] = k === 0 ? [{ a: "browser", b: "server" }] : [{ a: "browser", b: "hello1" }, { a: "hello1", b: "server" }]
  const reply = (id: string) => w.push({ a: "server", b: id }, { a: id, b: "browser" })
  if (k >= 2) { reply("hello2"); w.push({ a: "browser", b: "keys1" }, { a: "server", b: "keys2" }) }
  if (k >= 3) { reply("cert"); w.push({ a: "roots", b: "browser" }) }
  if (k >= 4) { reply("verify"); w.push({ a: "priv", b: "server" }) }
  if (k >= 5) { reply("fin1"); w.push({ a: "browser", b: "fin2" }, { a: "fin2", b: "server" }) }
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Shared keys", "Right server", "Nothing changed"],
  pressuresLabel: "What the browser knows",
  section: sectionLookup("security", "public-keys", sections["public-keys"]),
  boxes, frames, wires,
  bounds: { x: -60, y: -15, width: 840, height: 425 },
  navLabel: "Handshake steps",
  caption: {"lead": "One handshake.", "body": "Each step adds the next message. Use Next to walk through it in order."},
}

export function TlsScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
