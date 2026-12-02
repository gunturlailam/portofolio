import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Navbar from "@/components/Navbar";
import ProjectGrid from "@/components/ProjectGrid";
import Footer from "@/components/Footer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });

  return {
    title: t("allTitle"),
    description: t("allSubtitle"),
  };
}

export default async function ProjekPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("projects");

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <ProjectGrid
        pageSize={100}
        showViewAll={false}
        title={t("allTitle")}
        subtitle={t("allSubtitle")}
      />
      <Footer />
    </main>
  );
}
