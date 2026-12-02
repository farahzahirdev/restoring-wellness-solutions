import Image from "next/image";
import {
  ADDRESS_LINES,
  HOURS_LABEL,
  LOGO_LIGHT_URL,
  PHONE_HREF,
  PHONE_NUMBER,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="crisis">
          <strong>In crisis or thinking about suicide?</strong> Call or text{" "}
          <a href="tel:988">988</a>, any time, day or night.
        </p>

        <div className="footer-grid">
          <div className="footer-brand">
            <Image src={LOGO_LIGHT_URL} alt={SITE_NAME} width={2072} height={350} />
            <p>
              Women-led mental wellness and women&rsquo;s health care in
              Winston-Salem, North Carolina.
            </p>
          </div>

          <div>
            <h3>Contact</h3>
            <p>
              <a href={PHONE_HREF}>{PHONE_NUMBER}</a>
              <br />
              {HOURS_LABEL}
            </p>
          </div>

          <div>
            <h3>Clinic</h3>
            <p>
              {ADDRESS_LINES[0]}
              <br />
              {ADDRESS_LINES[1]}
            </p>
          </div>
        </div>

        <p className="footer-legal">
          Medical disclaimer: the content on this page is for general education
          and does not replace individualized medical advice. Spravato&reg;
          (esketamine) is FDA-approved for treatment-resistant depression in
          adults. IV ketamine for depression, anxiety, PTSD and other mood
          disorders is an off-label use. Hormone therapy and other treatments
          described here are not appropriate for every patient. Treatment is
          provided only after a clinical evaluation, and individual results
          vary.
        </p>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </span>
          <span className="footer-links">
            <a href={SITE_URL} target="_blank" rel="noopener noreferrer">
              Main website
            </a>
            <a
              href={`${SITE_URL}/contact/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
