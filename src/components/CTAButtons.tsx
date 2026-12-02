import { ArrowIcon, PhoneIcon } from "@/components/Icons";
import { FORM_SECTION_ID, PHONE_HREF, PHONE_NUMBER } from "@/lib/constants";

type Variant = "amber" | "navy" | "outline" | "outline-light" | "white";

type ButtonProps = {
  variant?: Variant;
  className?: string;
  label?: string;
};

const cls = (variant: Variant, className: string) =>
  `btn btn-${variant} ${className}`.trim();

/** Primary CTA: scrolls to the on-page lead form. */
export function QualifyButton({
  variant = "amber",
  className = "",
  label = "Find out if you Qualify",
}: ButtonProps) {
  return (
    <a href={`#${FORM_SECTION_ID}`} className={cls(variant, className)}>
      <span>{label}</span>
      <ArrowIcon className="btn-arrow" />
    </a>
  );
}

/** Primary CTA: click-to-call on the Twilio tracking number. */
export function CallButton({
  variant = "outline",
  className = "",
  label,
}: ButtonProps) {
  return (
    <a href={PHONE_HREF} className={cls(variant, className)}>
      <PhoneIcon className="btn-icon" />
      <span>{label ?? `Call ${PHONE_NUMBER}`}</span>
    </a>
  );
}

/** Text-style CTA. */
export function QualifyLink({ light = false }: { light?: boolean }) {
  return (
    <a
      href={`#${FORM_SECTION_ID}`}
      className={`text-cta${light ? " text-cta-light" : ""}`}
    >
      <span>Find out if you Qualify</span>
      <ArrowIcon className="btn-arrow" />
    </a>
  );
}
