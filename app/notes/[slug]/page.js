import { notFound } from "next/navigation";
import { notes } from "../../notes-data";
export function generateStaticParams() { return notes.map((n) => ({ slug: n.slug })); }
export default async function NotePage({ params }) {
  const { slug } = await params;
  const note = notes.find((n) => n.slug === slug);
  if (!note) notFound();
  return (<><p><a href="/">← All notes</a></p><h1>{note.title}</h1><p>{note.body}</p></>);
}
