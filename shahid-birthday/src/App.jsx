import { useState } from "react";
import axios from "axios";
import AdminDashboard from "./pages/AdminDashboard";
import { BirthdayProvider, useBirthday } from "./context/BirthdayContext";

import ShahidLogin from "./pages/ShahidLogin";
import ShahidDashboard from "./pages/ShahidDashboard";

import WelcomeScreen from "./pages/WelcomeScreen";
import StartAdventure from "./pages/StartAdventure";
import ChooseAdventure from "./pages/ChooseAdventure";

import BiryaniGame from "./games/biryani/BiryaniGame";
import CampingGame from "./games/camping/CampingGame";

import BirthdayCelebration from "./pages/BirthdayCelebration";
import BirthdayQuestions from "./pages/BirthdayQuestions";
import BirthdayWish from "./pages/BirthdayWish";
import AdminLogin from "./pages/AdminLogin";

function BirthdayApp() {
  const [currentScreen, setCurrentScreen] = useState("welcome");
  const [adminToken, setAdminToken] = useState(null);
  const [shahidToken, setShahidToken] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    player,
    setPlayer,
    selectedAdventure,
    setSelectedAdventure,
    answers,
    birthdayWish,
  } = useBirthday();

  // PAGE 1 → PAGE 2
  function handleStart() {
    setCurrentScreen("start");
  }

  // PAGE 2 → PAGE 3
  function handleNext(playerData) {
    setPlayer(playerData);
    setCurrentScreen("activities");
  }

  // CHOOSE AN ADVENTURE
  function handleChooseAdventure(adventureId) {
    setSelectedAdventure(adventureId);

    if (adventureId === "biryani") {
      setCurrentScreen("biryani");
    }
    if (adventureId === "camping") {
      setCurrentScreen("camping");
    }
  }

  // ADVENTURE → QUESTIONS
  function handleAdventureComplete() {
    setCurrentScreen("questions");
  }

  // QUESTIONS → BIRTHDAY WISH
  function handleQuestionsComplete() {
    setCurrentScreen("wish");
  }

  // SAVE SUBMISSION → BIRTHDAY CELEBRATION
  async function handleWishComplete() {
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const response = await axios.post(
        "https://shahid-birthday-game-vfjs.vercel.app/api/submissions",
        {
          playerName: player?.name,
          avatar: player?.avatar,
          adventure: selectedAdventure,
          answers: answers,
          birthdayWish: birthdayWish,
        },
      );

      if (response.data.success) {
        setCurrentScreen("photo");
      } else {
        setSubmitError("Could not save your birthday message.");
      }
    } catch (error) {
      console.error("Submission failed:", error);

      setSubmitError(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }
  //yogi
  if (window.location.pathname === "/shahid") {
    if (shahidToken) {
      return (
        <ShahidDashboard
          token={shahidToken}
          onLogout={() => setShahidToken(null)}
        />
      );
    }

    return <ShahidLogin onLogin={(token) => setShahidToken(token)} />;
  }
  //here added
  if (window.location.pathname === "/admin") {
    if (adminToken) {
      return (
        <AdminDashboard
          token={adminToken}
          onLogout={() => setAdminToken(null)}
        />
      );
    }

    return <AdminLogin onLogin={(token) => setAdminToken(token)} />;
  }
  return (
    <>
      {/* PAGE 1: WELCOME */}
      {currentScreen === "welcome" && <WelcomeScreen onStart={handleStart} />}

      {/* PAGE 2: CHOOSE AVATAR */}
      {currentScreen === "start" && <StartAdventure onNext={handleNext} />}

      {/* PAGE 3: CHOOSE ADVENTURE */}
      {currentScreen === "activities" && (
        <ChooseAdventure player={player} onChoose={handleChooseAdventure} />
      )}

      {/* PAGE 4: BIRYANI GAME */}
      {currentScreen === "biryani" && (
        <BiryaniGame onComplete={handleAdventureComplete} />
      )}

      {/* CAMPING GAME */}
      {/* CAMPING GAME */}
      {currentScreen === "camping" && (
        <CampingGame player={player} onComplete={handleAdventureComplete} />
      )}

      {/* PAGE 5: BIRTHDAY QUESTIONS */}
      {currentScreen === "questions" && (
        <BirthdayQuestions onComplete={handleQuestionsComplete} />
      )}

      {/* PAGE 6: BIRTHDAY WISH */}
      {currentScreen === "wish" && (
        <>
          <BirthdayWish
            onBack={() => setCurrentScreen("questions")}
            onComplete={handleWishComplete}
          />

          {isSubmitting && (
            <div className="submission-feedback">
              Saving your birthday message... 💜
            </div>
          )}

          {submitError && (
            <div className="submission-feedback" role="alert">
              {submitError}
            </div>
          )}
        </>
      )}

      {/* PAGE 7: BIRTHDAY CELEBRATION */}
      {currentScreen === "photo" && (
        <BirthdayCelebration onBack={() => setCurrentScreen("wish")} />
      )}
    </>
  );
}

function App() {
  return (
    <BirthdayProvider>
      <BirthdayApp />
    </BirthdayProvider>
  );
}

export default App;
