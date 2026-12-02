import Image from "next/image";
import Reveal from "@/components/Reveal";
import { QualifyButton } from "@/components/CTAButtons";
import { EXPECT_STEPS, IMAGES } from "@/lib/constants";

/** What happens after someone reaches out, so the form feels like a small first step. */
export default function WhatToExpect() {
  return (
    <section className="ex" aria-labelledby="ex-heading">
      <div className="wrap">
        <Reveal className="ex-head">
          <p className="kicker">What to expect</p>
          <h2 id="ex-heading">
            From first call to <em>feeling better.</em>
          </h2>
          <p>
            Four simple steps, with our team guiding you through each one.
          </p>
        </Reveal>

        <div className="ex-grid">
          <Reveal className="ex-photos">
            <div className="ex-photo ex-photo-main">
              <Image
                quality={95}
                src={IMAGES.consultation}
                alt="A Restoring Wellness Solutions provider talking with a patient resting in a recliner under a blanket in a treatment room."
                fill
                sizes="(max-width: 960px) 100vw, 520px"
                placeholder="blur"
              />
            </div>
            <div className="ex-photo ex-photo-small">
              <Image
                quality={95}
                src={IMAGES.renewal}
                alt="A woman with arms outstretched on a mountaintop above the clouds at sunrise."
                fill
                sizes="(max-width: 960px) 80vw, 440px"
                placeholder="blur"
              />
            </div>
          </Reveal>

          <ol className="ex-steps">
            {EXPECT_STEPS.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={((i % 4) + 1) as 1 | 2 | 3 | 4} className="ex-step">
                  <span className="ex-num">{i + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                    <span className="ex-meta">{step.meta}</span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="ex-cta">
          <QualifyButton variant="amber" />
          <span>Step one takes about two minutes.</span>
        </Reveal>
      </div>
    </section>
  );
}
