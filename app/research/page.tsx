import type { Metadata } from "next";
import Card from "@/components/Card";
import Nucleus from "@/components/Nucleus";
import { PageHead, Section } from "@/components/Page";
import Signal from "@/components/Signal";
import { phd, research } from "@/data/resume";

export const metadata: Metadata = { title: "Research" };

const emits = ["alpha", "cluster", "proton", "beam"] as const;

export default function Research() {
  const current = research.filter((r) => r.dates.endsWith("present"));
  const nuclear = research.filter((r) => !r.dates.endsWith("present"));
  return (
    <>
      <PageHead
        title={["Research"]}
        field="nuclei"
        caption="Like nuclei, these clusters merge and split. Move through them, or click."
      >
        From nuclear decay to machine learning and brain signals, at the University of Mumbai.
      </PageHead>
      <section className="thesis wrap" aria-label="PhD thesis">
        <p className="soft">
          PhD thesis, {phd.dates}. {phd.place}.
        </p>
        <h2>{phd.title}</h2>
        <Signal />
      </section>
      <Section title="Current projects">
        <div className="pair">
          {current.map((r) => (
            <Card key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <p className="soft">{r.dates}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Nuclear physics, 2019">
        <div className="pair">
          {nuclear.map((r, i) => (
            <Card key={r.title}>
              <Nucleus emits={emits[i]} />
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
