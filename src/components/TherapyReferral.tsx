import Reveal from "@/components/Reveal";
import { UsersIcon } from "@/components/Icons";

/** Small note that therapy referrals are available alongside a treatment. */
export default function TherapyReferral({ title, text }: { title: string; text: string }) {
  return (
    <Reveal className="ref-note">
      <span className="ref-note-icon">
        <UsersIcon className="icon-sm" />
      </span>
      <p>
        <strong>{title}</strong> {text}
      </p>
    </Reveal>
  );
}
