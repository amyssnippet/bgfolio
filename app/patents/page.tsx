import type { Metadata } from "next";
import { Entries, PageHead, Section } from "@/components/Page";
import Patents from "@/components/Patents";
import { funded } from "@/data/resume";

export const metadata: Metadata = { title: "Patents and funded projects" };

export default function PatentsPage() {
  return (
    <>
      <PageHead title={["Patents"]} field="ripples">
        Inventions I have registered or filed, and projects funded by Atharva University.
      </PageHead>
      <Section title="Patents and designs">
        <Patents />
      </Section>
      <Section title="Sponsored by Atharva University, 2025–26">
        <Entries items={funded.map((p) => ({ title: p.title, org: p.status, date: p.budget }))} />
      </Section>
    </>
  );
}
