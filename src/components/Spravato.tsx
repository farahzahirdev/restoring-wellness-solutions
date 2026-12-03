import Image from "next/image";
import Reveal from "@/components/Reveal";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { CheckIcon, DropIcon, ShieldIcon, UsersIcon } from "@/components/Icons";
import TherapyReferral from "@/components/TherapyReferral";
import { IMAGES, SPRAVATO_BENEFITS, SPRAVATO_SECTION_ID } from "@/lib/constants";

const ICONS = { shield: ShieldIcon, users: UsersIcon, check: CheckIcon, drop: DropIcon } as const;

/** Brief section 2: benefits, FDA approval, supervised environment, insurance coverage. */
export default function Spravato() {
  return (
    <section id={SPRAVATO_SECTION_ID} className="svc svc-spravato" aria-labelledby="spv-heading">
      <div className="wrap svc-grid">
        <div className="svc-copy">
          <Reveal>
            <p className="kicker">
              <span>01</span> Spravato&reg; (esketamine)
            </p>
            <h2 id="spv-heading">
              When antidepressants haven&rsquo;t been <em>enough.</em>
            </h2>
            <p className="svc-lead">
              Spravato&reg; is an FDA-approved nasal spray for adults with
              treatment-resistant depression. It works differently from daily
              antidepressants and is given here in a private room, under the
              supervision of our team and psychiatric nurse practitioner Amy
              Main, PMHNP-BC.
            </p>
          </Reveal>

          <ul className="svc-cards">
            {SPRAVATO_BENEFITS.map((item, i) => {
              const Icon = ICONS[item.icon];
              return (
                <li key={item.title}>
                  <Reveal delay={((i % 2) + 1) as 1 | 2} className="svc-card">
                    <span className="svc-card-icon">
                      <Icon className="icon-sm" />
                    </span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <Reveal className="svc-schedule">
            <p>
              <strong>About 2 hours</strong> per visit
            </p>
            <p>
              <strong>Twice a week</strong> for the first 4 weeks
            </p>
            <p>
              <strong>Then weekly</strong> or every other week
            </p>
          </Reveal>

          <TherapyReferral
            title="Therapy referrals available."
            text="We can refer you to a therapist to work alongside your Spravato® treatment."
          />

          <Reveal className="svc-ctas">
            <QualifyButton variant="amber" />
            <CallButton variant="outline" />
          </Reveal>
        </div>

        <Reveal delay={2} className="svc-visual">
          <div className="svc-arch">
            <Image
              quality={95}
              src={IMAGES.spravato}
              alt="A Spravato treatment kit on a marble table in a Restoring Wellness Solutions treatment room."
              fill
              sizes="(max-width: 960px) 100vw, 480px"
              placeholder="blur"
            />
          </div>
          <div className="svc-badge">
            <ShieldIcon className="icon-md" />
            <span>
              <strong>FDA-approved</strong>
              Covered by many insurance plans
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
