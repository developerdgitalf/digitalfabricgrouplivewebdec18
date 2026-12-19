
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import HeroPage from "./pages/Heropage";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import WhyDigitalFabric from "./pages/WhyDigitalFabric";
import TFIFramework from "./pages/TFIFramework";
import AISWITCHFramework from "./pages/AISWITCHFramework";
import AISwitchStoryboards from "./pages/AISwitchStoryboards";
import MarketingSuccessStories from "./pages/MarketingSuccessStories";
import CopygamieFramework from "./pages/CopygamieFramework";
import Insights from "./pages/Insights";
import FeaturedInsights from "./pages/FeaturedInsights";
import ISGStudies from "./pages/ISGStudies";
import MindsetMatters from "./pages/MindsetMatters";
import TowardsFrontierEnterprises from "./pages/TowardsFrontierEnterprises";

const queryClient = new QueryClient();

const AppRoutes = () => {
  const location = useLocation();

  // Independent layout for the new hero page
  const isHeroPage = location.pathname === "/hero";

  return (
    <>
      {/* Hide existing Navbar on hero page */}
      {!isHeroPage && <Navbar />}

      <ScrollToTop />

      <Routes>
        {/* Homepage */}
        <Route path="/" element={<Home />} />

        {/* Independent DIGITALFABRIC Hero */}
        <Route path="/hero" element={<HeroPage />} />

        {/* Existing pages */}
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/why-digital-fabric"
          element={<WhyDigitalFabric />}
        />

        <Route
          path="/resources/ti-framework"
          element={<TFIFramework />}
        />

        <Route
          path="/resources/towards-frontier-enterprises-3"
          element={<TowardsFrontierEnterprises />}
        />

        <Route
          path="/resources/aiswitch-framework"
          element={<AISWITCHFramework />}
        />

        <Route
          path="/resources/aiswitch-storyboards"
          element={<AISwitchStoryboards />}
        />

        <Route
          path="/marketing-success-stories"
          element={<MarketingSuccessStories />}
        />

        <Route
          path="/copygamie-framework-free-use"
          element={<CopygamieFramework />}
        />

        <Route
          path="/insights"
          element={<Insights />}
        />

        <Route
          path="/featured-insights"
          element={<FeaturedInsights />}
        />

        <Route
          path="/isg-studies-and-brochures"
          element={<ISGStudies />}
        />

        <Route
          path="/mind-matters"
          element={<MindsetMatters />}
        />

        <Route
          path="/mindsetmatters-charts-visuals"
          element={<MindsetMatters />}
        />

        <Route
          path="/resources/mindset-matters"
          element={<MindsetMatters />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>

      {/* Hide existing Footer on hero page */}
      {!isHeroPage && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
