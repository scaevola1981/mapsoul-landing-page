import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PlanetaryAtlasClient from "@/components/PlanetaryAtlasClient";

export const metadata: Metadata = {
  title: "Atlasul Planetar",
  description:
    "Explorează cele 10 arhetipuri planetare din astrologia integrativă: Soarele, Luna, Mercur, Venus, Marte, Jupiter, Saturn, Uranus, Neptun și Pluto.",
  alternates: {
    canonical: "/atlas",
  },
};

export default function AtlasPage() {
  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Arhetipuri Psihologice"
        title="Atlasul Planetar"
        description="Fiecare corp ceresc reflectă o funcție psihologică esențială din interiorul nostru. Filtrează după categorie și apasă pe orice planetă pentru detalii."
        breadcrumbLabel="Atlas Planetar"
      />
      <PlanetaryAtlasClient />
    </main>
  );
}
