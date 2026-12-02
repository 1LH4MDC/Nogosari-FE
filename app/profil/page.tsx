import type { Metadata } from "next";
import { ProfilPage } from "@/components";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Profil Destana Nogosari: Sejarah, Visi & Misi",
  description:
    "Kenali Desa Nogosari Tanggap Bencana: sejarah, visi misi, tupoksi pengurus, batas wilayah, dan peta lokasi program LIMA-SI di Kecamatan Rambipuji, Jember.",
  path: "/profil",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Profil Destana", path: "/profil" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      <ProfilPage />
    </>
  );
}
