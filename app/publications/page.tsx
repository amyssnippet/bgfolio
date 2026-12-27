import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import Publications from "@/components/Publications";

export const metadata: Metadata = { title: "Publications" };

export default function PublicationsPage() {
  return (
    <>
      <PageHead
        title={["Publications"]}
        field="prism"
        caption="Splitting sunlight into its spectrum is the idea behind the hybrid solar systems in my papers."
      >
        Journal articles, conference papers and preprints. Underlined titles open the paper.
      </PageHead>
      <div className="section wrap">
        <Publications />
      </div>
    </>
  );
}
