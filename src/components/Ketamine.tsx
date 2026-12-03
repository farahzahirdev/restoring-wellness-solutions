import Image from "next/image";
import Reveal from "@/components/Reveal";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { CheckIcon } from "@/components/Icons";
import TherapyReferral from "@/components/TherapyReferral";
import { IMAGES, KETAMINE_CONDITIONS, KETAMINE_SECTION_ID } from "@/lib/constants";

const CLINICAL = [
  "New patient evaluation before any infusion",
  "Infusions led by experienced nurse anesthetists (CRNAs)",
  "A clinician monitors you throughout",
];

const COMPASSIONATE = [
  "Your own private room, recliner and blankets",
  "A 1.5 to 2 hour appointment, with a 40 minute infusion",
  "Psychiatric follow-up, not an infusion in isolation",
];

/** Brief section 3: conditions treated, clinical and compassionate care. */
export default function Ketamine() {
  return (
    <section id={KETAMINE_SECTION_ID} className="svc svc-ketamine" aria-labelledby="ket-heading">
      <div className="wrap svc-grid svc-grid-flip">
        <Reveal className="svc-visual">
          <div className="svc-arch">
            <Image
              quality={95}
              src={IMAGES.ketamine}
              alt="A man resting in a recliner under a blanket during an IV ketamine infusion, with a vital signs monitor beside him."
              fill
              sizes="(max-width: 960px) 160vw, 880px"
              placeholder="blur"
            />
          </div>
        </Reveal>

        <div className="svc-copy">
          <Reveal>
            <p className="kicker">
              <span>02</span> IV Ketamine Infusion Therapy
            </p>
            <h2 id="ket-heading">
              Relief that works <em>differently.</em>
            </h2>
            <p className="svc-lead">
              A low-dose ketamine infusion for people whose symptoms
              haven&rsquo;t responded to other treatment, given in a calm,
              private room by a team that combines clinical expertise with
              genuine compassion.
            </p>
          </Reveal>

          <Reveal className="ket-conds">
            <p className="svc-label">Conditions we treat</p>
            <ul>
              {KETAMINE_CONDITIONS.map((c, i) => (
                <li key={c.name}>
                  <span>0{i + 1}</span>
                  {c.name}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="ket-care">
            <div>
              <p className="svc-label">Clinical</p>
              <ul>
                {CLINICAL.map((item) => (
                  <li key={item}>
                    <CheckIcon className="icon-xs" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="svc-label">Compassionate</p>
              <ul>
                {COMPASSIONATE.map((item) => (
                  <li key={item}>
                    <CheckIcon className="icon-xs" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <TherapyReferral
            title="Ketamine-assisted psychotherapy referrals available."
            text="Want therapy alongside your infusions? We can connect you with a therapist who offers it."
          />

          <Reveal className="svc-ctas">
            <QualifyButton variant="amber" />
            <CallButton variant="outline" />
          </Reveal>
          <p className="svc-note">
            In crisis or having thoughts of suicide right now? Call or text 988,
            any time.
          </p>
        </div>
      </div>
    </section>
  );
}
