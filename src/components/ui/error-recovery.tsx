"use client";

import TrackedPhoneLink from "@/components/ui/tracked-phone-link";
import { company } from "@/data/company";

export default function ErrorRecovery({ retry }: { retry: () => void }) {
  return (
    <section
      aria-labelledby="recovery-heading"
      style={{
        maxWidth: "38rem",
        marginInline: "auto",
        padding: "clamp(7rem, 16vh, 12rem) 1.5rem 4rem",
        color: "hsl(var(--foreground, 222 47% 11%))",
        fontFamily: "var(--font-inter, system-ui), sans-serif",
      }}
    >
      <h1 id="recovery-heading" style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 700, lineHeight: 1.2 }}>
        Die Seite ist vorübergehend nicht erreichbar.
      </h1>
      <p style={{ marginBlock: "1rem 1.5rem", lineHeight: 1.6 }}>
        Versuchen Sie es erneut oder rufen Sie Rohrreinigung Kraft in Nürnberg an.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem 1.5rem" }}>
        <button
          type="button"
          onClick={retry}
          style={{ background: "#075985", color: "white", border: 0, borderRadius: "0.5rem", font: "inherit", fontWeight: 600, padding: "0.8rem 1.25rem", cursor: "pointer" }}
        >
          Erneut versuchen
        </button>
        <TrackedPhoneLink
          source="error_recovery"
          href={`tel:${company.contact.phone.replace(/\s+/g, "")}`}
          style={{ color: "inherit", textDecoration: "underline", paddingBlock: "0.75rem", fontWeight: 600 }}
        >
          {company.contact.phoneDisplay} anrufen
        </TrackedPhoneLink>
      </div>
    </section>
  );
}
