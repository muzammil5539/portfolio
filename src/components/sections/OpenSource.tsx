import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { contributionUrl, issues, pullRequests, type Contribution } from "@/data/contributions";

function List({ title, items }: { title: string; items: Contribution[] }) {
  return (
    <div>
      <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.1em] text-text-muted">{title}</h3>
      <Reveal as="ul" className="flex flex-col border-b border-border">
        {items.map((c) => (
          <RevealItem key={contributionUrl(c)} as="li" className="border-t border-border">
            <a href={contributionUrl(c)} target="_blank" rel="noopener noreferrer" className="group flex flex-wrap gap-x-8 gap-y-2 py-5">
              <span className="w-24 shrink-0">
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 font-mono text-xs uppercase tracking-[0.08em] ${
                    c.state === "merged" ? "border-accent-text text-accent-text" : "border-border text-text-muted"
                  }`}
                >
                  {c.state}
                </span>
              </span>
              <span className="min-w-0 flex-[1_1_320px]">
                <span className="block break-words font-mono text-[13px] text-text-muted">
                  {c.repo} #{c.number}
                </span>
                <span className="mt-1 block text-foreground group-hover:text-accent-text">{c.summary}</span>
              </span>
            </a>
          </RevealItem>
        ))}
      </Reveal>
    </div>
  );
}

export default function OpenSource() {
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="border-b border-border bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          id="open-source-title"
          index="03"
          label="Open source"
          title="Work in other people's projects"
          intro="Pull requests and issues on public repositories I don't own. Each one links to GitHub."
        />
        <div className="flex flex-col gap-10">
          <List title="Pull requests" items={pullRequests} />
          <List title="Issues reported" items={issues} />
        </div>
      </div>
    </section>
  );
}
