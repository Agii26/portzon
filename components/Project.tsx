import Image from "next/image";

export type ProjectData = {
  slug: string; title: string; status: string; meta: string[]; summary: string; role: string;
  features: string[]; build: string; verify: string; stack: string[];
  image?: { src: string; alt: string; w: number; h: number };
  links: { label: string; href: string }[];
};

export default function Project({ p, n }: { p: ProjectData; n: number }) {
  return (
    <article className="proj" id={p.slug}>
      <span className="num" aria-hidden="true">{String(n).padStart(2, "0")}</span>
      {p.image && <Image className="shot" src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(max-width:900px) 100vw, 380px" />}
      <div className="body">
        <p className="meta"><span className="status">{p.status}</span>{p.meta.map((m) => <span key={m}>{m}</span>)}</p>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <p className="role"><b>My role:</b> {p.role}</p>
        <details>
          <summary>View details</summary>
          <ul className="feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="panel show-build"><b>Build.</b> {p.build}</div>
          {p.verify && <div className="panel show-verify"><b>Verify.</b> {p.verify}</div>}
        </details>
        <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
        {p.links.length > 0 && <p className="links">{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</p>}
      </div>
    </article>
  );
}
