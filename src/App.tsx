import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { TopicsList, TopicView } from "./pages/Topics";
import Flashcards from "./pages/Flashcards";
import Written from "./pages/Written";
import MCQ from "./pages/MCQ";
import Cloze from "./pages/Cloze";
import Glossary from "./pages/Glossary";
import Exam from "./pages/Exam";
import Daily from "./pages/Daily";
import Progress from "./pages/Progress";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="topics" element={<TopicsList />} />
        <Route path="topics/:topicId" element={<TopicView />} />
        <Route path="flashcards" element={<Flashcards />} />
        <Route path="written" element={<Written />} />
        <Route path="mcq" element={<MCQ />} />
        <Route path="cloze" element={<Cloze />} />
        <Route path="glossary" element={<Glossary />} />
        <Route path="exam" element={<Exam />} />
        <Route path="daily" element={<Daily />} />
        <Route path="progress" element={<Progress />} />
      </Route>
    </Routes>
  );
}
