"use client";
import { useEffect, useState } from "react";

type Lens = "build" | "verify";

export default function LensToggle() {
  const [lens, setLens] = useState<Lens>("build");

  useEffect(() => {
    setLens(document.documentElement.dataset.lens === "verify" ? "verify" : "build");
    document.documentElement.dataset.ready = "true";
  }, []);

  const choose = (l: Lens) => {
    setLens(l);
    document.documentElement.dataset.lens = l;
    const u = new URL(location.href);
    u.searchParams.set("lens", l);
    if (u.hash === "#build" || u.hash === "#verify") u.hash = "";
    history.replaceState(null, "", u);
  };

  return (
    <div className="lens" role="group" aria-label="Viewing lens">
      {(["build", "verify"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lens === l} onClick={() => choose(l)}>
          {l === "build" ? "Build" : "Verify"}
        </button>
      ))}
    </div>
  );
}
