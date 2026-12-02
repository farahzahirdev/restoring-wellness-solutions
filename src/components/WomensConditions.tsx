import Reveal from "@/components/Reveal";
import { DropIcon, MoonIcon, SunIcon } from "@/components/Icons";
import { WOMENS_CONDITIONS } from "@/lib/constants";

const ICONS = { drop: DropIcon, moon: MoonIcon, sun: SunIcon } as const;

/** PMDD, perimenopause and menopause as three life stages on a timeline. */
export default function WomensConditions() {
  return (
    <div className="ls">
      <Reveal className="ls-head">
        <p className="svc-label">Conditions we treat</p>
        <h3>Care for every stage of life</h3>
      </Reveal>

      <Reveal className="ls-line">
        <span className="ls-line-track" aria-hidden="true" />
        {WOMENS_CONDITIONS.map((c, i) => (
          <span key={c.name} className="ls-stop" aria-hidden="true" style={{ "--d": i } as React.CSSProperties}>
            <span className="ls-dot" />
            <span className="ls-stage">{c.stage}</span>
          </span>
        ))}
      </Reveal>

      <ul className="ls-cards">
        {WOMENS_CONDITIONS.map((c, i) => {
          const Icon = ICONS[c.icon];
          return (
            <li key={c.name}>
              <Reveal delay={(i + 1) as 1 | 2 | 3} className="ls-card">
                <div className="ls-card-top">
                  <span className="ls-icon">
                    <Icon className="icon-md" />
                  </span>
                  <span className="ls-num">0{i + 1}</span>
                </div>
                <p className="ls-stage-m">{c.stage}</p>
                <h4>{c.name}</h4>
                <p className="ls-text">{c.text}</p>
                <p className="ls-signs-label">Common signs</p>
                <ul className="ls-signs">
                  {c.signs.map((sign) => (
                    <li key={sign}>{sign}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
