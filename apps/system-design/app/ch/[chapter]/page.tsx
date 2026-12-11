import { notFound, redirect } from "next/navigation"
import { chapters, sectionHref, sectionsOf } from "@/lib/chapters"

export const dynamicParams = false

export function generateStaticParams() {
  return chapters.map((c) => ({ chapter: c.slug }))
}

export default async function ChapterIndex({ params }: { params: Promise<{ chapter: string }> }) {
  const { chapter } = await params
  const c = chapters.find((x) => x.slug === chapter)
  if (!c) notFound()
  redirect(sectionHref(c, sectionsOf(c)[0]))
}
