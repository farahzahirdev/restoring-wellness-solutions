import Image from "next/image";
import WomensConditions from "@/components/WomensConditions";
import Reveal from "@/components/Reveal";
import TherapyReferral from "@/components/TherapyReferral";
import { CallButton, QualifyButton } from "@/components/CTAButtons";
import { ArrowIcon, CheckIcon, LeafIcon } from "@/components/Icons";
import {
  IMAGES,
  WOMENS_HEALTH_URL,
  WOMENS_OPTIONS,
  WOMENS_SECTION_ID,
} from "@/lib/constants";

/**
 * Brief section 4: PMDD, perimenopause, menopause; HRT and nonhormonal options;
 * no mental health diagnosis required; collaborative care with the psych NP.
 */
export default function WomensHealth() {
  const { hormonal, nonhormonal } = WOMENS_OPTIONS;

  return (
    <section id={WOMENS_SECTION_ID} className="wh" aria-labelledby="wh-heading">
      <div className="wrap">
        <div className="wh-top">
          <Reveal className="wh-intro">
            <p className="kicker">
              <span>03</span> Women&rsquo;s Health Care
              <span className="pw-new">New</span>
            </p>
            <h2 id="wh-heading">
              PMDD, perimenopause and menopause, <em>cared for together.</em>
            </h2>
            <p className="wh-lead">
              Our women&rsquo;s health provider, Kari McChesney, MSN, FNP-C,
              works alongside our psychiatric nurse practitioner, Amy Main,
              PMHNP-BC. Physical and emotional health are looked at together,
              in one clinic, with one plan.
            </p>
            <div className="wh-assure">
              <LeafIcon className="icon-md" />
              <p>
                <strong>No mental health diagnosis needed.</strong> You can come
                to us for hot flashes, night sweats, sleep or cycle changes,
                mood changes, or all of these.
              </p>
            </div>
          </Reveal>

          <Reveal delay={2} className="wh-visual">
            <div className="wh-arch">
              <Image
                quality={95}
                src={IMAGES.womensFeature}
                alt="A smiling woman with blonde hair in a white dress, relaxing on a garden bench."
                fill
                sizes="(max-width: 960px) 120vw, 580px"
                placeholder="blur"
              />
            </div>
            <div className="wh-team">
              <span className="wh-team-mono">KM</span>
              <span className="wh-team-plus" aria-hidden="true">+</span>
              <span className="wh-team-mono wh-team-mono-b">AM</span>
              <span className="wh-team-text">
                <strong>Collaborative care</strong>
                Women&rsquo;s health + psychiatric NP
              </span>
            </div>
          </Reveal>
        </div>

        <WomensConditions />

        <div className="bt">
          <Reveal className="bt-tile bt-hrt">
            <div className="bt-hrt-media">
              <Image
                quality={90}
                src={IMAGES.womensHrt}
                alt="A woman with curly hair in a cozy knit sweater, arms open wide among mossy forest trees."
                fill
                sizes="(max-width: 1100px) 100vw, 720px"
                placeholder="blur"
                className="bt-hrt-img"
              />
            </div>
            <div className="bt-hrt-body">
              <p className="bt-label">Option one</p>
              <h3>{hormonal.title}</h3>
              <p>{hormonal.text}</p>
              <ul className="bt-orbs">
                {hormonal.items.map((item, i) => (
                  <li key={item} style={{ "--d": i } as React.CSSProperties}>
                    <span className="bt-orb" aria-hidden="true">
                      {item.slice(0, 1)}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={1} className="bt-tile bt-non">
            <p className="bt-label">Option two</p>
            <h3>{nonhormonal.title}</h3>
            <p>{nonhormonal.text}</p>
            <ul className="bt-chips">
              {nonhormonal.items.map((item, i) => (
                <li key={item} style={{ "--d": i } as React.CSSProperties}>
                  <CheckIcon className="icon-xs" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={2} className="bt-tile bt-photo">
            <Image
              quality={90}
              src={IMAGES.womensTogether}
              alt="A smiling woman in a knit hat and scarf outdoors with mountains behind her."
              fill
              sizes="(max-width: 960px) 100vw, 400px"
              placeholder="blur"
            />
            <span className="bt-photo-tag">Decided together, with you</span>
          </Reveal>

          <Reveal delay={3} className="bt-tile bt-note">
            <LeafIcon className="icon-md" />
            <h3>A careful review first</h3>
            <p>
              Hormone therapy and other treatments are not appropriate for every
              patient. Not every mood change is caused by hormones, and our
              psychiatric team is in the same clinic if you need more support.
            </p>
          </Reveal>
        </div>

        <div className="wh-ref">
          <TherapyReferral
            title="Therapy referrals available."
            text="Hormonal changes can affect your mood and well-being. If talking with a therapist would help, we can refer you."
          />
        </div>

        <Reveal className="wh-foot">
          <div className="wh-foot-ctas">
            <QualifyButton variant="amber" />
            <CallButton variant="outline" />
            <a
              href={WOMENS_HEALTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cta"
            >
              <span>Read more</span>
              <ArrowIcon className="btn-arrow" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
