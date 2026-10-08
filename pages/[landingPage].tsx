import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import SeoLandingPage from "@/components/SeoLandingPage";
import { getAppUrl } from "@/lib/config/runtime";
import { getSeoLandingPage, seoLandingPages, type SeoLandingPageData } from "@/lib/seo-landing-pages";

interface LandingPageProps {
  page: SeoLandingPageData;
  appUrl: string;
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: seoLandingPages.map((page) => ({ params: { landingPage: page.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<LandingPageProps> = async ({ params }) => {
  const slug = typeof params?.landingPage === "string" ? params.landingPage : "";
  const page = getSeoLandingPage(slug);

  if (!page) {
    return { notFound: true };
  }

  return {
    props: {
      page,
      appUrl: getAppUrl(),
    },
  };
};

export default function LandingPageRoute({ page, appUrl }: InferGetStaticPropsType<typeof getStaticProps>) {
  return <SeoLandingPage page={page} appUrl={appUrl} />;
}
