import type { Metadata } from "next";
import { Timeline } from "@/components/aceternity/timeline";
import { PageHead, Section } from "@/components/Page";
import { duties, jobs } from "@/data/resume";

export const metadata: Metadata = { title: "Teaching" };

export default function Teaching() {
  return (
    <>
      <PageHead
        title={["Teaching"]}
        field="magnet"
        caption="Your cursor is a magnet. These needles trace its field lines."
      >
        About nine years of teaching physics, around five of them as an assistant professor.
      </PageHead>
      <Section title="Experience">
        <Timeline
          data={jobs.map((job) => ({
            title: job.dates,
            content: (
              <div className="job">
                <h3>{job.employer}</h3>
                <p>{job.role}</p>
                <p className="soft">{job.text}</p>
              </div>
            ),
          }))}
        />
      </Section>
      <Section title="Responsibilities at Atharva College of Engineering">
        <dl className="duties">
          {duties.map((d) => (
            <div key={d.name}>
              <dt>{d.name}</dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
