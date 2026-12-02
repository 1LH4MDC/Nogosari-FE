import type { Metadata } from "next";
import { LayananPage } from "@/components";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Layanan LIMA-SI Desa Nogosari — 5 Program",
  description:
    "Jelajahi 5 program LIMA-SI Desa Nogosari: SI-Kencana, SI-Care, SI-Rasa, SI-Larung, dan SI-Tanggap untuk kesiapsiagaan bencana berbasis komunitas dan IoT.",
  path: "/layanan",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Layanan", path: "/layanan" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      <LayananPage />
    </>
  );
}
