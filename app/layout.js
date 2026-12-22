import "./globals.css";
export const metadata = { title: "Next.js Practice Notes", description: "Small Next.js app-router practice app by Raju Sharma" };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body>
      <header className="top"><a href="/">Next.js practice notes</a><nav><a href="/notes/routing">Routing</a><a href="/api/health">API health</a></nav></header>
      <main>{children}</main>
      <footer>Learning project by Raju Sharma — notes, not a product.</footer>
    </body></html>
  );
}
