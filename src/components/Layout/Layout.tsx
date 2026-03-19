import type { ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  children: ReactNode;
};

export function Layout({ children }: Props) {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
      <header style={{ borderBottom: "1px solid #444", paddingBottom: "1rem", marginBottom: "2rem", display: "flex", gap: "1rem" }}>
        <nav>
          <Link to="/" style={{ marginRight: "1rem", fontWeight: "bold" }}>home</Link>
          <Link to="/ny-frett" style={{ fontWeight: "bold" }}>new news</Link>
        </nav>
      </header>

      <main>
        {children}
      </main>

      <footer style={{ borderTop: "1px solid #444", paddingTop: "1rem", marginTop: "3rem", fontSize: "0.8rem", color: "#888" }}>
        <p>Vefforritun 2 - Verkefni 4</p>
      </footer>
    </div>
  );
}
