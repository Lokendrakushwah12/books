export function Note({ title = "First principle", children }: { title?: string; children: React.ReactNode }) {
  return (
    <aside className="box note">
      <p className="box-title">{title}</p>
      {children}
    </aside>
  );
}

export function Work({ children }: { children: React.ReactNode }) {
  return (
    <aside className="box work">
      <p className="box-title">At work</p>
      {children}
    </aside>
  );
}

export function Tradeoff({ title, gain, cost }: { title: string; gain: string[]; cost: string[] }) {
  return (
    <div className="box tradeoff">
      <p className="box-title">Tradeoff · {title}</p>
      <div className="cols">
        <div><p className="label gain">You get</p><ul>{gain.map((g) => <li key={g}>{g}</li>)}</ul></div>
        <div><p className="label cost">You pay</p><ul>{cost.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </div>
    </div>
  );
}

export function Fig({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <figure className="fig">
      <figcaption><span>Figure {n}</span> {title}</figcaption>
      {children}
    </figure>
  );
}
