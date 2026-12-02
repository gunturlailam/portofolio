import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import CertificateGrid from "@/components/CertificateGrid";
import Footer from "@/components/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "certificates" });

  return {
    title: t("allTitle"),
    description: t("allSubtitle"),
  };
}

export default async function SertifikatPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("certificates");

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <CertificateGrid
        limit={100}
        showViewAll={false}
        title={t("allTitle")}
        subtitle={t("allSubtitle")}
        cols="sm:grid-cols-2 lg:grid-cols-3"
      />
      <Footer />
    </main>
  );
}
