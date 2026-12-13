import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { CtaBand, PageIntro, SampleNote } from "@/components/ui";

export const metadata: Metadata = { title: "Portfolio", description: "Living rooms, kitchens, bedrooms and whole homes designed by Design Flow in Lagos." };

export default function PortfolioPage() {
  return (
    <>
      <PageIntro lines={["Homes we've shaped", "around their owners"]} intro="Every project begins with the people who live there. Browse by room, then open any project to see the brief, the palette and the materials.">
        <div className="mt-5"><SampleNote>Projects are sample case studies; photography is sample imagery for this demonstration.</SampleNote></div>
      </PageIntro>
      <section aria-label="Projects" className="container-page pb-28 sm:pb-40">
        <PortfolioGrid />
      </section>
      <CtaBand />
    </>
  );
}
