import { createContext, useContext, useState } from "react";

const BirthdayContext = createContext(null);

export function BirthdayProvider({ children }) {
  const [player, setPlayer] = useState(null);
  const [selectedAdventure, setSelectedAdventure] = useState(null);
  const [answers, setAnswers] = useState({});
  const [birthdayWish, setBirthdayWish] = useState("");
  const [photoUrl, setPhotoUrl] = useState(null);

  return (
    <BirthdayContext.Provider
      value={{
        player,
        setPlayer,
        selectedAdventure,
        setSelectedAdventure,
        answers,
        setAnswers,
        birthdayWish,
        setBirthdayWish,
        photoUrl,
        setPhotoUrl,
      }}
    >
      {children}
    </BirthdayContext.Provider>
  );
}

export function useBirthday() {
  const context = useContext(BirthdayContext);

  if (!context) {
    throw new Error("useBirthday must be used inside BirthdayProvider");
  }

  return context;
}
