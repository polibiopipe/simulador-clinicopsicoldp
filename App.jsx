import React, { useMemo, useState } from "react";
import { HomeScreen } from "./components/HomeScreen.jsx";
import { StudentPanel } from "./components/StudentPanel.jsx";
import { InterviewRoom } from "./components/InterviewRoom.jsx";
import { FeedbackScreen } from "./components/FeedbackScreen.jsx";
import { caseData } from "./data/caseData.js";
import { createPatientReply } from "./utils/patientEngine.js";
import { buildFeedback } from "./utils/feedback.js";

const screens = {
  home: "home",
  panel: "panel",
  interview: "interview",
  feedback: "feedback"
};

export default function App() {
  const [screen, setScreen] = useState(screens.home);
  const [history, setHistory] = useState([]);

  const feedback = useMemo(() => buildFeedback(history), [history]);

  function handleStartOver() {
    setHistory([]);
    setScreen(screens.home);
  }

  function handleAsk(question) {
    const reply = createPatientReply(question, history);
    setHistory((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        question,
        answer: reply.text,
        tags: reply.tags,
        createdAt: new Date().toISOString()
      }
    ]);
  }

  return (
    <main className="app-shell">
      {screen === screens.home && (
        <HomeScreen onStart={() => setScreen(screens.panel)} />
      )}

      {screen === screens.panel && (
        <StudentPanel
          caseData={caseData}
          onBeginInterview={() => setScreen(screens.interview)}
        />
      )}

      {screen === screens.interview && (
        <InterviewRoom
          caseData={caseData}
          history={history}
          onAsk={handleAsk}
          onFinish={() => setScreen(screens.feedback)}
        />
      )}

      {screen === screens.feedback && (
        <FeedbackScreen
          feedback={feedback}
          history={history}
          onRestart={handleStartOver}
          onBackToCase={() => setScreen(screens.panel)}
        />
      )}
    </main>
  );
}
