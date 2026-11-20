import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ContactPage from "./pages/ContactPage";
import LocalPage from "./pages/LocalPage";
import NotFound from "./pages/NotFound";
import MentionsLegales from "./pages/mentions-legales/page";
import CGV from "./pages/cgv/page";
import PolitiqueConfidentialite from "./pages/politique-confidentialite/page";
import { SERVICES } from "./data/services";
import { LOCAL_PAGES } from "./data/locations";

/** Liste des URL publiques : sert au pré-rendu et au sitemap. */
export const STATIC_PATHS = [
  "/",
  "/services",
  ...SERVICES.map((s) => `/services/${s.slug}`),
  ...LOCAL_PAGES.map((p) => `/${p.slug}`),
  "/contact",
  "/mentions-legales",
  "/politique-de-confidentialite",
  "/cgv",
];

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/services/:slug" element={<ServiceDetailPage />} />
    <Route path="/contact" element={<ContactPage />} />
    {LOCAL_PAGES.map((p) => (
      <Route key={p.slug} path={`/${p.slug}`} element={<LocalPage slug={p.slug} />} />
    ))}
    <Route path="/mentions-legales" element={<MentionsLegales />} />
    <Route path="/politique-de-confidentialite" element={<PolitiqueConfidentialite />} />
    <Route path="/cgv" element={<CGV />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);
