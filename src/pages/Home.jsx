import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import DomainExplorer from "../components/home/DomainExplorer";
import GrowthJourney from "../components/home/GrowthJourney";
import WhyNestlytics from "../components/home/WhyNestlytics";
import TeamOrbit from "../components/home/TeamOrbit";

export default function Home({ setShowForm }) {
  return (
    <>
      <Hero setShowForm={setShowForm} />
      <Stats />
      <DomainExplorer />
      <GrowthJourney />
      <WhyNestlytics />
      <TeamOrbit />
    </>
  );
}