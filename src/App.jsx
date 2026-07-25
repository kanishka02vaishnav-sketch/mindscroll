import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Splash from "./Splash";
import LandingPage from "./pages/LandingPage";
import ExplorePage from "./pages/ExplorePage";
import AuthWrapper from "./AuthWrapper";

export default function App() {
  const [screen, setScreen] = useState("splash");

  if (screen === "splash") {
    return <Splash onFinish={() => setScreen("welcome")} />;
  }

  if (screen === "welcome") {
    return (
      <>
        <Navbar
          onExplore={() => setScreen("explore")}
          onGetStarted={() => setScreen("auth")}
        />

        <LandingPage
          onExplore={() => setScreen("explore")}
          onGetStarted={() => setScreen("auth")}
        />
      </>
    );
  }

  if (screen === "explore") {
    return (
      <>
        <Navbar
          onExplore={() => setScreen("explore")}
          onGetStarted={() => setScreen("auth")}
        />

        <ExplorePage
          onBack={() => setScreen("welcome")}
          onGetStarted={() => setScreen("auth")}
        />
      </>
    );
  }

  return <AuthWrapper />;
}