import { talent } from "@/content/ai/engagement";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/icons";

/** Roster of hireable roles: a typographic list, each row opens up on hover/focus. */
export function TalentRoster() {
  return (
    <div aria-labelledby="ai-talent-title" role="region" className="mt-[var(--block-gap)] grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4" data-reveal>
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
          <p className="ai-kbd text-muted">AI talent</p>
          <h3 id="ai-talent-title" className="h3 mt-4 !text-[clamp(1.6rem,2.4vw,2.2rem)]">
            {talent.title}
          </h3>
          <p className="mt-5 leading-relaxed text-muted">{talent.text}</p>
          <ButtonLink href={talent.cta.href} className="mt-8">
            {talent.cta.label}
          </ButtonLink>
        </div>
      </div>

      <ol className="border-t border-[var(--rule)] lg:col-span-8" data-reveal>
        {talent.roles.map((r, i) => (
          <li key={r.name} className="ai-roster-row group">
            <span className="ai-kbd pt-1.5 text-muted">{String(i + 1).padStart(2, "0")}</span>
            <div className="min-w-0">
              <h4 className="text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.015em] transition-transform duration-500 [transition-timing-function:var(--ease-expo)] group-hover:translate-x-1 group-focus-within:translate-x-1">
                {r.name}
              </h4>
              <ul className="ai-roster-skills mt-3" aria-label={`${r.name.replace(/^Hire /, "")} skills`}>
                {r.skills.map((s) => (
                  <li key={s} className="ai-chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <a href="#contact" className="ai-roster-link">
              <span className="sr-only">Discuss: {r.name}</span>
              <ArrowUpRight size={16} />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
