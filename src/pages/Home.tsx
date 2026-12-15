import Hero from "@/components/Hero";
import GroupShowcase from "@/components/GroupShowcase";
import VideoSection from "@/components/VideoSection";
import HowWeHelp from "@/components/HowWeHelp";
import FounderQuote from "@/components/FounderQuote";

const Home = () => {
  return (
    <main>
      <VideoSection />
      

      <GroupShowcase />
      <HowWeHelp />
      <FounderQuote />
    </main>
  );
};

export default Home;
