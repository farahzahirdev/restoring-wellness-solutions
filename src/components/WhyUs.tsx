import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HeartIcon, LeafIcon, UsersIcon } from "@/components/Icons";
import { IMAGES, INSURERS, TESTIMONIALS, WHY_PILLARS, WHY_SECTION_ID } from "@/lib/constants";

const ICONS = [HeartIcon, UsersIcon, LeafIcon];

/** Brief section 5: women-led, collaborative care, warm/respectful environment, real testimonials. */
export default function WhyUs() {
  return (
    <section id={WHY_SECTION_ID} className="wy" aria-labelledby="wy-heading">
      <div className="wrap">
        <Reveal className="wy-head">
          <p className="kicker">Why Restoring Wellness</p>
          <h2 id="wy-heading">
            Empowering healing through <em>women&rsquo;s leadership.</em>
          </h2>
        </Reveal>

        <div className="wy-grid">
          <Reveal className="wy-photo">
            <Image
              quality={95}
              src={IMAGES.team}
              alt="Four members of the Restoring Wellness Solutions team standing together at the clinic's orange front doors."
              fill
              sizes="(max-width: 960px) 130vw, 720px"
              placeholder="blur"
            />
          </Reveal>

          <ul className="wy-pillars">
            {WHY_PILLARS.map((p, i) => {
              const Icon = ICONS[i];
              return (
                <li key={p.title}>
                  <Reveal delay={((i % 3) + 1) as 1 | 2 | 3} className="wy-pillar">
                    <span className="wy-pillar-icon">
                      <Icon className="icon-md" />
                    </span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="wy-reviews" aria-label="Patient testimonials">
        <p className="wy-reviews-title">What our patients say</p>
        <p className="sr-only">
          {TESTIMONIALS.map((t) => `"${t.quote}" ${t.name}.`).join(" ")}
        </p>
        <div className="loop" aria-hidden="true">
          <div className="loop-track">
            {[0, 1].map((g) => (
              <div key={g} className="loop-group">
                {TESTIMONIALS.map((t) => (
                  <figure key={t.name} className="review">
                    <span className="review-mark">&ldquo;</span>
                    <blockquote>{t.quote}</blockquote>
                    <figcaption>{t.name}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
        <p className="wy-fine">
          Real reviews from Restoring Wellness Solutions patients. Individual
          results vary.
        </p>
      </div>

      <div className="wrap wy-ins" aria-labelledby="wy-ins-title">
        <p className="wy-reviews-title" id="wy-ins-title">
          Insurance plans we work with
        </p>
        <ul className="ins-grid">
          {INSURERS.map((ins, i) => (
            <li key={ins.name}>
              <Reveal delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="ins-tile">
                <Image
                  src={ins.logo}
                  alt={ins.name}
                  className="ins-img"
                  sizes="180px"
                />
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="wy-fine">
          Spravato&reg; is covered by many plans. We check your coverage and
          explain any costs before anything is booked. A new patient
          women&rsquo;s health evaluation is $225; in-network costs may differ.
        </p>
      </div>
    </section>
  );
}
