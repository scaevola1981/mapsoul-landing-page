import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ZodiacMirrorsStage from "@/components/ZodiacMirrorsStage";

export const metadata: Metadata = {
  title: "Oglinzile Zodiacului",
  description:
    "Explorează cele 12 zodii în galeria 3D cu oglinzi aurii. Apasă pe oglinda zodiei tale pentru a-i descoperi arhetipul, lumina interioară și lecția evolutivă.",
  alternates: {
    canonical: "/zodii",
  },
};

export default function ZodiiPage() {
  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Cercul celor 12 Arhetipuri"
        title="Oglinzile Zodiacului"
        description="Alege oglinda zodiei tale pentru a-i descoperi arhetipul, lumina interioară și lecția evolutivă."
        breadcrumbLabel="Zodii"
      />
      <ZodiacMirrorsStage />
    </main>
  );
}
