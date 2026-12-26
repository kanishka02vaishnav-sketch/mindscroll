import "./ExplorePage.css";
import ExploreHero from "../components/Explore/ExploreHero/ExploreHero";
import TheReach from "../components/Explore/TheReach/TheReach";
import TheWonder from "../components/Explore/TheWonder/TheWonder";
import TheAche from "../components/Explore/TheAche/TheAche";
import TheSlip from "../components/Explore/TheSlip/TheSlip";
import TheReturn from "../components/Explore/TheReturn/TheReturn";
import TodaysMoment from "../components/Explore/EvidenceChapter/TodaysMoment/TodaysMoment";

export default function ExplorePage() {
  return (
    <main className="explore-page">
      <ExploreHero />

      <TheReach />

      <TheWonder />

      <TheAche />

      <TheSlip />

      <TheReturn />

      <TodaysMoment />
    </main>
  );
}