
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

// GLOBAL COMPONENTS
import Navbar2 from "./components/Navbar2";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// PAGE COMPONENTS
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

// REACT QUERY CLIENT
const queryClient = new QueryClient();

// APPLICATION ROUTES
const AppRoutes = () => {
  const location = useLocation();

  const isHeroPage = location.pathname === "/hero";

  return (
    <>
      {/* =====================================
          GLOBAL NAVBAR2
          VISIBLE ON ALL WEBSITE PAGES
      ===================================== */}
      {/* Show global Navbar2 only on pages without an internal navbar */}
{location.pathname !== "/" && location.pathname !== "/hero" && (
  <Navbar2 />
)}

      {/* SCROLL TO TOP */}
      <ScrollToTop />

      {/* =====================================
          WEBSITE ROUTES
      ===================================== */}
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* INDEPENDENT HERO PAGE */}
        <Route
          path="/hero"
          element={<HeroPage />}
        />

        {/* CONTACT */}
        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* WHY DIGITALFABRIC */}
        <Route
          path="/why-digital-fabric"
          element={<WhyDigitalFabric />}
        />

        {/* =====================================
            RESOURCES
        ===================================== */}

        {/* TI FRAMEWORK */}
        <Route
          path="/resources/ti-framework"
          element={<TFIFramework />}
        />

        {/* TOWARDS FRONTIER ENTERPRISES 3.0 */}
        <Route
          path="/resources/towards-frontier-enterprises-3"
          element={<TowardsFrontierEnterprises />}
        />

        {/* AISWITCH FRAMEWORK */}
        <Route
          path="/resources/aiswitch-framework"
          element={<AISWITCHFramework />}
        />

        {/* AISWITCH STORYBOARDS */}
        <Route
          path="/resources/aiswitch-storyboards"
          element={<AISwitchStoryboards />}
        />

        {/* MARKETING SUCCESS STORIES */}
        <Route
          path="/marketing-success-stories"
          element={<MarketingSuccessStories />}
        />

        {/* COPYGAMIE FRAMEWORK */}
        <Route
          path="/copygamie-framework-free-use"
          element={<CopygamieFramework />}
        />

        {/* =====================================
            INSIGHTS
        ===================================== */}

        <Route
          path="/insights"
          element={<Insights />}
        />

        <Route
          path="/featured-insights"
          element={<FeaturedInsights />}
        />

        {/* ISG STUDIES */}
        <Route
          path="/isg-studies-and-brochures"
          element={<ISGStudies />}
        />

        {/* MINDSET MATTERS */}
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

        {/* =====================================
            404 NOT FOUND
        ===================================== */}

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      {/* GLOBAL FOOTER
          HIDDEN ONLY ON INDEPENDENT HERO PAGE */}
      {!isHeroPage && <Footer />}

    </>
  );
};

// MAIN APPLICATION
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
