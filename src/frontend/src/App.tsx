import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import About from "@/pages/About";
import Contact from "@/pages/Contact";
import FAQ from "@/pages/FAQ";
import Home from "@/pages/Home";
import BathroomCleaning from "@/pages/services/BathroomCleaning";
import BondCleaning from "@/pages/services/BondCleaning";
import CarpetCleaning from "@/pages/services/CarpetCleaning";
import OvenCleaning from "@/pages/services/OvenCleaning";
import WallSpotCleaning from "@/pages/services/WallSpotCleaning";
import WindowCleaning from "@/pages/services/WindowCleaning";

import Buderim from "@/pages/suburbs/Buderim";
import Caloundra from "@/pages/suburbs/Caloundra";
import CoolumBeach from "@/pages/suburbs/CoolumBeach";
import KawanaWaters from "@/pages/suburbs/KawanaWaters";
import Maroochydore from "@/pages/suburbs/Maroochydore";
import Mooloolaba from "@/pages/suburbs/Mooloolaba";
import Nambour from "@/pages/suburbs/Nambour";
import NoosaHeads from "@/pages/suburbs/NoosaHeads";
import Palmview from "@/pages/suburbs/Palmview";
import PeregianBeach from "@/pages/suburbs/PeregianBeach";
import SippyDowns from "@/pages/suburbs/SippyDowns";
import TwinWaters from "@/pages/suburbs/TwinWaters";

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Toaster />
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: About,
});
const faqRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/faq",
  component: FAQ,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const bondCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/bond-cleaning",
  component: BondCleaning,
});
const carpetCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/carpet-cleaning",
  component: CarpetCleaning,
});
const ovenCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/oven-cleaning",
  component: OvenCleaning,
});
const windowCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/window-cleaning",
  component: WindowCleaning,
});
const bathroomCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/bathroom-cleaning",
  component: BathroomCleaning,
});
const wallSpotCleaningRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/wall-spot-cleaning",
  component: WallSpotCleaning,
});

// Suburb routes
const noosaHeadsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/noosa-heads",
  component: NoosaHeads,
});
const maroochydoreRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/maroochydore",
  component: Maroochydore,
});
const caloundraRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/caloundra",
  component: Caloundra,
});
const mooloolabaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/mooloolaba",
  component: Mooloolaba,
});
const kawanaWatersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/kawana-waters",
  component: KawanaWaters,
});
const buderimRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/buderim",
  component: Buderim,
});
const nambourRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/nambour",
  component: Nambour,
});
const coolumBeachRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/coolum-beach",
  component: CoolumBeach,
});
const sippyDownsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/sippy-downs",
  component: SippyDowns,
});
const palmviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/palmview",
  component: Palmview,
});
const peregianBeachRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/peregian-beach",
  component: PeregianBeach,
});
const twinWatersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/suburbs/twin-waters",
  component: TwinWaters,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  faqRoute,
  contactRoute,
  bondCleaningRoute,
  carpetCleaningRoute,
  ovenCleaningRoute,
  windowCleaningRoute,
  bathroomCleaningRoute,
  wallSpotCleaningRoute,
  noosaHeadsRoute,
  maroochydoreRoute,
  caloundraRoute,
  mooloolabaRoute,
  kawanaWatersRoute,
  buderimRoute,
  nambourRoute,
  coolumBeachRoute,
  sippyDownsRoute,
  palmviewRoute,
  peregianBeachRoute,
  twinWatersRoute,
]);

const router = createRouter({ routeTree, defaultPreload: "intent" });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
