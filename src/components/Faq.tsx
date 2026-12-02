"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { CallButton } from "@/components/CTAButtons";
import { PlusIcon } from "@/components/Icons";
import { FAQS, FAQ_SECTION_ID } from "@/lib/constants";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id={FAQ_SECTION_ID} className="fq" aria-labelledby="fq-heading">
      <div className="wrap fq-grid">
        <Reveal className="fq-head">
          <p className="kicker">Questions</p>
          <h2 id="fq-heading">
            Good questions, <em>honest answers.</em>
          </h2>
          <p>
            Still unsure? A real person on our team will talk it through with
            you, with no pressure.
          </p>
          <CallButton variant="outline" />
        </Reveal>

        <Reveal delay={2} className="fq-list">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.q} className={`fq-item${open ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    className="fq-q"
                    aria-expanded={open}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span className="fq-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="fq-text">{item.q}</span>
                    <span className="fq-plus" aria-hidden="true">
                      <PlusIcon className="icon-sm" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${index}`}
                  className="fq-a"
                  role="region"
                  aria-labelledby={`faq-q-${index}`}
                  inert={!open}
                >
                  <div className="fq-a-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
