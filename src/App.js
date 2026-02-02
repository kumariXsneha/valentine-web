import { useState } from "react";
import NamePage from "./Components/NamePage";
import QuestionPage from "./Components/QuestionPage";
import AreYouSurePage from "./Components/AreYouSurePage";
import HeartbreakPage from "./Components/HeartBreakPage";
import LastChancePage from "./Components/LastChancePage";
import YesCelebrationPage from "./Components/YesCelebrationPage";
import NoPage from "./Components/NoPage";


export default function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [noCount, setNoCount] = useState(0);

  return (
    <>
      {step === 1 && <NamePage setName={setName} setStep={setStep} />}

      {step === 2 && (
        <QuestionPage
          name={name}
          setStep={setStep}
          noCount={noCount}
          setNoCount={setNoCount}
        />
      )}

      {step === 3 && <AreYouSurePage name={name} setStep={setStep} noCount={noCount} setNoCount={setNoCount} />}

      {step === 4 && <LastChancePage name={name} setStep={setStep} />}

{step === 5 && <HeartbreakPage name={name} setStep={setStep} />}

      {step === 6 && <YesCelebrationPage name={name} />}

      {step === 7 && <NoPage />}
    </>
  );
  
}
