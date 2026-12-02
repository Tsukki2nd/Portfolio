// One row of scrolling tags. Pure CSS, no JavaScript.
export default function Marquee({ items }: { items: string[] }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-row">
        <div className="marquee-track">
          {[0, 1].map((dup) =>
            items.map((t, i) => (
              <span key={`${dup}-${i}`} className="marquee-chip">
                <i />
                {t}
              </span>
            )),
          )}
        </div>
      </div>
    </div>
  );
}
