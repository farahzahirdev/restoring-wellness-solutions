"use client";

import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import { PhoneIcon } from "@/components/Icons";
import {
  FORM_HEIGHT,
  FORM_ID,
  FORM_IFRAME_ID,
  FORM_NAME,
  FORM_SECTION_ID,
  HOURS_LABEL,
  PHONE_HREF,
  PHONE_NUMBER,
} from "@/lib/constants";
import { mountAndBindGhlForm, unmountGhlEmbed } from "@/lib/ghlEmbed";

const FORM_MIN_HEIGHT = "900px";

export default function QualifyForm() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const unbind = mountAndBindGhlForm(host, {
      id: FORM_ID,
      name: FORM_NAME,
      height: FORM_HEIGHT,
      iframeId: FORM_IFRAME_ID,
      minHeight: FORM_MIN_HEIGHT,
      borderRadius: "14px",
    });

    const iframe = host.querySelector("iframe");
    if (iframe) {
      iframe.setAttribute("data-cookie-consent", "true");
      iframe.setAttribute("data-cookie-consent-provider", "auto");
    }

    return () => {
      unbind();
      unmountGhlEmbed(host);
    };
  }, []);

  return (
    <section id={FORM_SECTION_ID} className="qf" aria-labelledby="qf-heading">
      <div className="qf-orb qf-orb-a" aria-hidden="true" />
      <div className="qf-orb qf-orb-b" aria-hidden="true" />
      <div className="wrap qf-grid">
        <Reveal className="qf-copy">
          <p className="kicker">Get started</p>
          <h2 id="qf-heading">
            Find out if you <em>Qualify.</em>
          </h2>
          <p className="qf-lead">
            Interested in Spravato&reg;, IV ketamine or Women&rsquo;s Health
            Care? Answer a few quick questions. It takes about two minutes, and
            it&rsquo;s private.
          </p>

          <a href={PHONE_HREF} className="qf-call">
            <span className="qf-call-icon">
              <PhoneIcon className="icon-md" />
            </span>
            <span>
              <span className="qf-call-label">Rather talk to a person?</span>
              <span className="qf-call-num">{PHONE_NUMBER}</span>
              <span className="qf-call-hours">{HOURS_LABEL}</span>
            </span>
          </a>
        </Reveal>

        <Reveal delay={2} className="qf-panel">
          <div
            ref={hostRef}
            className="embed-host"
            style={{ minHeight: FORM_MIN_HEIGHT }}
            aria-label="Qualification form"
          />
          <p className="sms-consent">
            By submitting this form, you agree to be contacted by Restoring
            Wellness Solutions by phone, email and SMS text message about your
            inquiry and appointments. Message frequency varies. Message and
            data rates may apply. Reply STOP to opt out or HELP for help.
            Consent is not a condition of treatment. We never sell your
            information.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
