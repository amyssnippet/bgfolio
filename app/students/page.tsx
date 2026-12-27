import type { Metadata } from "next";
import Card from "@/components/Card";
import { Section } from "@/components/Page";
import ProjectMarquee from "@/components/ProjectMarquee";
import Title from "@/components/Title";
import { guidedCount, guidedOthers, guidedPoster, guidedWinners } from "@/data/resume";

export const metadata: Metadata = { title: "Student projects" };

export default function Students() {
  return (
    <>
      <header className="page-head students-head">
        <div className="wrap">
          <Title lines={["Student", "projects"]} />
          <p className="lede">
            I have guided {guidedCount} B.E. projects, from assistive devices to renewable energy.
          </p>
        </div>
        <ProjectMarquee names={guidedOthers} />
      </header>
      <Section title="Recognised in competition">
        <div className="winners">
          {guidedWinners.map((g) => (
            <Card key={g.title}>
              <p className="prize">{g.result}</p>
              <h3>{g.title}</h3>
              <p className="soft">{g.event}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="Also entered in the Avinya Project Competition 2025">
        <ul className="chips">
          {guidedOthers.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p className="soft after">{guidedPoster}</p>
      </Section>
    </>
  );
}
