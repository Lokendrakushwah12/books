import "allo-font/allo.css";
import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";
import { chapters, parts } from "@/lib/chapters";

export const metadata: Metadata = {
  title: { default: "Learn System Design", template: "%s · Learn System Design" },
  description: "System design from first principles: the building blocks, the tradeoffs and the numbers you use at work.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <nav className="toc" aria-label="Contents">
            <Link href="/" className="brand">Learn System Design</Link>
            <Link href="/#contents" className="mobile-contents">Contents</Link>
            {parts.map((p) => (
              <div key={p}>
                <p className="toc-part">{p}</p>
                <ol>
                  {chapters.filter((c) => c.part === p).map((c) => (
                    <li key={c.slug}>
                      <Link href={`/ch/${c.slug}`}><span className="num">{c.n}</span>{c.title}</Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </nav>
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
