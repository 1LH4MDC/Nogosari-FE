import type { Metadata } from "next";
import { MonitoringPage } from "@/components";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Monitoring Ketinggian Air Sungai Nogosari",
  description:
    "Pantau ketinggian air Sungai Nogosari secara real-time lewat sensor IoT. Lihat status aman, siaga, bahaya, grafik 24 jam, dan log pembacaan sensor terbaru.",
  path: "/monitoring",
});

const breadcrumb = breadcrumbJsonLd([
  { name: "Beranda", path: "/" },
  { name: "Monitoring IoT", path: "/monitoring" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      <MonitoringPage />
    </>
  );
}
