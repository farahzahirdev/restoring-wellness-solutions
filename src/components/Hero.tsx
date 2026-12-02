import Image from "next/image";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { DropIcon, LeafIcon, ShieldIcon } from "@/components/Icons";
import { HERO_CHIPS, IMAGES } from "@/lib/constants";

const ICONS = {
  shield: ShieldIcon,
  drop: DropIcon,
  leaf: LeafIcon,
} as const;

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-media" aria-hidden="true">
        <Image
          quality={95}
          src={IMAGES.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          className="hero-img"
        />
        <span className="hero-overlay" />
      </div>

      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="hero-tagline">Innovative mental wellness &amp; women&rsquo;s health</p>

          <h1 id="hero-heading">
            Feel like yourself again,{" "}
            <em>in mind and body.</em>
          </h1>

          <p className="hero-lead">
            Spravato&reg; and IV ketamine for depression that hasn&rsquo;t
            lifted, and now women&rsquo;s health care for PMDD, perimenopause
            and menopause. Women-led, collaborative care in Winston-Salem, NC.
          </p>

          <ul className="hero-chips" aria-label="Treatment highlights">
            {HERO_CHIPS.map((chip) => {
              const Icon = ICONS[chip.icon];
              return (
                <li key={chip.label}>
                  <Icon className="icon-sm" />
                  {chip.label}
                </li>
              );
            })}
          </ul>

          <div className="hero-ctas">
            <QualifyButton variant="amber" className="btn-lg" />
            <CallButton variant="white" className="btn-lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
