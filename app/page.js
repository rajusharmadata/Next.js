import { notes } from "./notes-data";
export default function Home() {
  return (<>
    <h1>What I am learning in Next.js</h1>
    <p>Three short notes, each backed by code in this repository. Open a note, then read the file it points at.</p>
    <ul className="note-list">
      {notes.map((n) => (<li key={n.slug}><a href={`/notes/${n.slug}`}>{n.title}</a><p>{n.summary}</p></li>))}
    </ul>
  </>);
}
