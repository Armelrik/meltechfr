import React from "react";
import { BrowserRouter } from "react-router-dom";
import { StaticRouter } from "react-router-dom/server";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "./routes";
import ScrollToTop from "./components/ScrollToTop";

interface AppProps {
  /** Fourni uniquement lors du pré-rendu (build) */
  url?: string;
  helmetContext?: { helmet?: HelmetServerState };
}

/**
 * Arbre unique, partagé par le navigateur (main.tsx) et le pré-rendu (entry-server.tsx) :
 * les deux doivent être strictement identiques pour que l'hydratation réussisse.
 */
const App = ({ url, helmetContext }: AppProps) => {
  const routes = (
    <>
      <ScrollToTop />
      <AppRoutes />
    </>
  );
  return (
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <TooltipProvider>
          <Sonner />
          {url !== undefined ? (
            <StaticRouter location={url}>{routes}</StaticRouter>
          ) : (
            <BrowserRouter>{routes}</BrowserRouter>
          )}
        </TooltipProvider>
        <SpeedInsights />
        <Analytics />
      </HelmetProvider>
    </React.StrictMode>
  );
};

export default App;
