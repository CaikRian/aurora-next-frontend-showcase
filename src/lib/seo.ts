import { DefaultSeoProps } from "next-seo";

export const defaultSEO: DefaultSeoProps = {
  titleTemplate: "%s | Aurora",
  defaultTitle: "Aurora",
  description: "Next.js + React front-end showcase",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    site_name: "Aurora"
  },
  twitter: {
    cardType: "summary_large_image"
  },
};
