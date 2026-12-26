
import Hero from "../components/Hero/Hero";
import EmotionalTransition from "../components/EmotionalTransition/EmotionalTransition";
import ReflectionJourney from "../components/ReflectionJourney/ReflectionJourney";
import BackgroundCanvas from "../components/BackgroundCanvas/BackgroundCanvas";
import HowMindScrollWorks from "../components/HowMindScrollWorks/HowMindScrollWorks";
import WhyDifferent from "../components/WhyDifferent/WhyDifferent";
import "./LandingPage.css";


export default function LandingPage({
  onGetStarted,
  onExplore,
}) {
  return (
    <>

     <main className="landing-page">

    <BackgroundCanvas />

  <Hero onGetStarted={onGetStarted} />

<WhyDifferent />

<EmotionalTransition />

<ReflectionJourney />

<HowMindScrollWorks />

</main>
    </>
  );
}