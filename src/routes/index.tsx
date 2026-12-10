import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import mainIcon from "../assets/feeldream/main-icon.png.asset.json";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Feeldream Repl Co" },
    { name: "description", content: "Lihat Script HTML Ter-update di Feeldream.id!" },
    { property: "og:title", content: "Feeldream Repl Co" },
    { property: "og:description", content: "Lihat Script HTML Ter-update di Feeldream.id!" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  const [date, setDate] = useState("");
  useEffect(() => {
    setDate(new Intl.DateTimeFormat("id-ID", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    }).format(new Date()));
  }, []);
  return (
    <main className="feeldream-home">
      <article className="feeldream-card" aria-label="Feeldream">
        <div className="feeldream-profile">
          <img src={mainIcon.url} alt="Feeldream" width={80} height={80} fetchPriority="high" />
          <div>
            <h1>feeldream</h1>
            <p className="feeldream-date" data-testid="current-date">{date}</p>
          </div>
        </div>
        <p className="feeldream-description">Lihat Script HTML Ter-update di Feeldream.id!</p>
        <a className="feeldream-visit" href="https://www.feeldream.id/2023/01/script-feeldream.html?#punyasesuatu">
          Kunjungi
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>
        </a>
      </article>
    </main>
  );
}
