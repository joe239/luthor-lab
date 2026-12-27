import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://luthorlab.com";

const PUBLIC_ROUTES = [
  "/",
  "/nonna_italia",
  "/nonna_italia/it",
  "/nonna_italia/privacy",
  "/nonna_italia/it/privacy",
  "/onde-dallo-stretto",
  "/onde-dallo-stretto/en",
  "/onde-dallo-stretto/it",
  "/onde-dallo-stretto/fr",
  "/onde-dallo-stretto/de",
  "/onde-dallo-stretto/ja",
  "/onde-dallo-stretto/es",
  "/onde-dallo-stretto/pl",
  "/onde-dallo-stretto/sl",
  "/onde-dallo-stretto/el",
  "/onde-dallo-stretto/pt",
  "/onde-dallo-stretto/ro",
  "/onde-dallo-stretto/hu",
  "/onde-dallo-stretto/cs",
  "/onde-dallo-stretto/sk",
  "/onde-dallo-stretto/hr",
  "/onde-dallo-stretto/zh",
  "/onde-dallo-stretto/nl",
  "/onde-dallo-stretto/sv",
  "/onde-dallo-stretto/privacy",
  "/onde-dallo-stretto/it/privacy",
  "/riskpro",
  "/riskpro/privacy",
  "/folio/",
  "/folio/it/",
  "/folio/fr/",
  "/folio/de/",
  "/folio/es/",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}
