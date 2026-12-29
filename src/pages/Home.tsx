import NewHero from "@/components/Newhero";
import GroupShowcase from "@/components/GroupShowcase";
import VideoSection from "@/components/VideoSection";
import HowWeHelp from "@/components/HowWeHelp";
import FounderQuote from "@/components/FounderQuote";

const Home = () => {
  return (
    <main>
      
      <NewHero />
      <VideoSection />
            <GroupShowcase />
      <HowWeHelp />
      <FounderQuote />
    </main>
  );
};

export default Home;
