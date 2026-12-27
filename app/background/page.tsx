import type { Metadata } from "next";
import Morse from "@/components/Morse";
import { Entries, PageHead, Section } from "@/components/Page";
import { awards, certifications, education, radio, training } from "@/data/resume";

export const metadata: Metadata = { title: "Background" };

export default function Background() {
  return (
    <>
      <PageHead
        title={["Background"]}
        field="sky"
        caption="In 2013 I won first prize for building a telescope."
      >
        Awards, education, certifications and a ham radio licence.
      </PageHead>
      <Section title="Honours and awards">
        <Entries items={awards} />
      </Section>
      <Section title="Education">
        <Entries items={education} />
      </Section>
      <Section title="Ham radio">
        <div className="radio">
          <Morse sign={radio.callSign} />
          <p>{radio.text}</p>
        </div>
      </Section>
      <Section title="Certifications and exams">
        <Entries items={certifications} />
      </Section>
      <Section title="Faculty development and workshops">
        <Entries items={training} />
      </Section>
    </>
  );
}
