// Two rows of scrolling tags, moving in opposite directions. Pure CSS, no JavaScript.
export default function Marquee({ items }: { items: string[] }) {
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half).length ? items.slice(half) : items];
  return (
    <div className="marquee" aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className={r === 1 ? "marquee-row reverse" : "marquee-row"}>
          <div className="marquee-track">
            {[0, 1].map((dup) =>
              [...row, ...row].map((t, i) => (
                <span key={`${dup}-${i}`} className="marquee-chip">
                  <i />
                  {t}
                </span>
              )),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
