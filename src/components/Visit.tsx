import Image from "next/image";
import Reveal from "@/components/Reveal";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { ArrowIcon } from "@/components/Icons";
import {
  ADDRESS_LINES,
  HOURS,
  IMAGES,
  MAPS_EMBED_URL,
  MAPS_URL,
  VISIT_SECTION_ID,
} from "@/lib/constants";

/** Closing section: the clinic's front doors full-bleed, with visit details and the final CTAs. */
export default function Visit() {
  return (
    <section id={VISIT_SECTION_ID} className="vs" aria-labelledby="vs-heading">
      <div className="vs-media" aria-hidden="true">
        <Image
          src={IMAGES.entrance}
          alt=""
          fill
          sizes="100vw"
          quality={90}
          placeholder="blur"
        />
      </div>
      <div className="wrap vs-inner">
        <Reveal className="vs-card">
          <p className="kicker">Whenever you&rsquo;re ready</p>
          <h2 id="vs-heading">
            You deserve to feel like <em>yourself again.</em>
          </h2>
          <p className="vs-lead">
            Come through our orange doors in Winston-Salem, or start with a
            video visit. We&rsquo;ll listen first.
          </p>

          <div className="vs-ctas">
            <QualifyButton variant="amber" />
            <CallButton variant="outline" />
          </div>

        </Reveal>

        <Reveal delay={2} className="vs-place">
          <div className="vs-map">
            <iframe
              src={MAPS_EMBED_URL}
              title="Map showing Restoring Wellness Solutions at 1411 Old Mill Circle, Winston-Salem, NC"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <dl className="vs-info">
            <div>
              <dt>Address</dt>
              <dd>
                {ADDRESS_LINES[0]}
                <br />
                {ADDRESS_LINES[1]}
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="vs-dir">
                  Directions <ArrowIcon className="icon-xs" />
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>
                {HOURS.map((row) => (
                  <span key={row.days}>
                    {row.days}: {row.time}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
