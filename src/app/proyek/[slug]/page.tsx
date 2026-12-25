import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudiesData, CaseStudySlug } from "@/data/caseStudies";
import CaseStudyView from "@/components/CaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const validSlugs: CaseStudySlug[] = ["skillswap", "edutrack-id", "plusfood"];

export function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudiesData[slug as CaseStudySlug];

  if (!study) {
    return {
      title: "Studi Kasus Tidak Ditemukan | Mirza",
    };
  }

  return {
    title: `Studi Kasus ${study.title} | Mirza | UI/UX Designer`,
    description: study.subtitle,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = caseStudiesData[slug as CaseStudySlug];

  if (!study) {
    notFound();
  }

  return <CaseStudyView study={study} />;
}
