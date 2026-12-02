import type { Metadata } from "next";
import { HomePage } from "@/components";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Desa Nogosari Tanggap Bencana — Monitoring Banjir IoT",
  description:
    "Portal resmi Desa Nogosari Tanggap Bencana: profil Destana, 5 program LIMA-SI, monitoring ketinggian air sungai IoT real-time, dan data kelompok rentan.",
  path: "/",
});

export default function Page() {
  return <HomePage />;
}
