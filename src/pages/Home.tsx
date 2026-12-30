import NewHero from "@/components/Newhero";
import VideoSection from "@/components/VideoSection";
import GroupShowcase from "@/components/GroupShowcase";
import TrustedOrganizations from "@/components/TrustedOrganizations";
import HowWeHelp from "@/components/HowWeHelp";
import FounderQuote from "@/components/FounderQuote";

const Home = () => {
  return (
    <main className="w-full">
      {/* Normal document flow: hero, one shared company selector, then showcase. */}
      <NewHero />
      <VideoSection />
      <GroupShowcase />

      <HowWeHelp />
<TrustedOrganizations />
      <FounderQuote />
    </main>
  );
};

export default Home;
