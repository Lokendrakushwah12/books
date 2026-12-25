import type { Book, Chapter } from "@/books/types"
import { FalseAlarms } from "@/components/FalseAlarms"
import sections from "./sections.json"
import { prereqs } from "./prereqs"
import { practice } from "./practice"
import { scenarios } from "./practice/scenarios"
import { SecurityArt } from "./cover"

const chapters: Chapter[] = [
  { part: "Start here", slug: "before-you-start", n: "0", title: "Before you start", blurb: "The basics the rest assumes: what secure means, what a login does, encryption and hashing, and who a program runs as." },
  { part: "Foundations", slug: "thinking", n: "1", title: "Thinking about security", blurb: "Secure against whom, to protect what? The questions that come before any tool." },
  { part: "Foundations", slug: "opponents", n: "2", title: "Who attacks, and why", blurb: "States, criminals, insiders and people you know. Each wants something different, so each needs a different defence." },
  { part: "Foundations", slug: "people", n: "3", title: "People and phishing", blurb: "People make predictable mistakes. Design for that instead of blaming them." },
  { part: "Foundations", slug: "login", n: "4", title: "Passwords and proving who you are", blurb: "Slow hashes, stolen lists, second factors, passkeys, and why recovery is the real front door." },
  { part: "Foundations", slug: "protocols", n: "5", title: "Protocols", blurb: "How two machines prove things to each other, and the small gaps that let a third one in." },
  { part: "Cryptography", slug: "secret-keys", n: "6", title: "Secret-key cryptography", blurb: "Good ciphers rarely break. The way they're used does." },
  { part: "Cryptography", slug: "public-keys", n: "7", title: "Public keys, certificates and TLS", blurb: "Agreeing on a secret in public, and knowing whose key you're holding." },
  { part: "Systems", slug: "access-control", n: "8", title: "Access control", blurb: "Who may do what, where that is written down, and how to take it away again." },
  { part: "Systems", slug: "software-bugs", n: "9", title: "When software breaks", blurb: "Overflows, races and leaks: how a small mistake hands over the whole machine, and what stops it." },
  { part: "Systems", slug: "web", n: "10", title: "Web attacks", blurb: "Injection, scripts in the wrong page, forged requests and missing checks, with the fix for each." },
  { part: "Systems", slug: "networks", n: "11", title: "Networks under attack", blurb: "Floods, malware and walls, and why being inside the network should mean nothing." },
  { part: "Systems", slug: "private-data", n: "12", title: "Private data that leaks anyway", blurb: "Names are easy to remove. Hiding who the data is about is much harder." },
  { part: "Systems", slug: "money", n: "13", title: "Money, fraud and bookkeeping", blurb: "Banks have fought insiders for centuries. What their habits teach any system that must not lie." },
  { part: "Making it good", slug: "economics", n: "14", title: "The economics of security", blurb: "Most systems fail because the person who could fix it isn't the one who pays." },
  { part: "Making it good", slug: "building", n: "15", title: "Building it in", blurb: "Threat models, layers, reviews and builds: security as part of ordinary work." },
  { part: "Making it good", slug: "incidents", n: "16", title: "When it goes wrong", blurb: "Notice, contain, recover, tell people, learn. Practise before you need it." },
  { part: "Systems you'll design", slug: "design-login", n: "17", title: "Design: a login system", blurb: "From sign-up to recovery, with someone trying to get in at every step." },
  { part: "Systems you'll design", slug: "design-saas", n: "18", title: "Design: a product with many customers", blurb: "One product, many companies, and a wall between them that has to hold every time." },
  { part: "Systems you'll design", slug: "design-pipeline", n: "19", title: "Design: a build and deploy pipeline", blurb: "The machine that can change everything you run. Protect it like it matters." },
  { part: "Reference", slug: "cheat-sheet", n: "A", title: "Cheat sheet", blurb: "Every rule, number and choice on one page." },
  { part: "Reference", slug: "glossary", n: "B", title: "Glossary", blurb: "Every term, defined once, in plain words." },
  { part: "Reference", slug: "references", n: "C", title: "References", blurb: "The book this follows, and where every current number comes from." },
]

export const security: Book = {
  slug: "security",
  title: "Learn Security Engineering",
  short: "security",
  tagline: "How systems get attacked, and how to build ones that hold",
  source: { title: "Security Engineering, 3rd edition", author: "Ross Anderson", url: "https://www.cl.cam.ac.uk/archive/rja14/book.html" },
  blurb:
    "How attackers think, why systems fail, and which defences are worth their cost. A companion to Ross Anderson's classic for people who build software, with today's guidance and simulators you can play with.",
  cover: { board: "#ecc94b", inks: ["#2b2350", "#e0334c"], Art: SecurityArt },
  highlights: ["Attacks explained so you can stop them", "Today's login, web and supply-chain guidance", "Three systems you design before reading"],
  chapters,
  sections,
  intro: {
    heading: "Someone is going to try",
    body: [
      "Ordinary engineering makes things work. Security engineering keeps them working when somebody clever wants them to fail. The tools matter less than the questions: who would attack this, what do they want, and what is the cheapest way in?",
      "This companion follows Ross Anderson's Security Engineering, which is free to read on the author's site. It covers the parts a working developer uses, in plain words and fresh examples, and adds current guidance on passkeys, web attacks, supply chains and ransomware. Attacks are explained only as far as you need to stop them.",
    ],
  },
  prereqs,
  practice,
  scenarios,
  featured: { from: "Chapter 13", caption: "Change how rare fraud is and how good the detector is, and see who gets stopped.", Figure: FalseAlarms },
}
