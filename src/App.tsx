import "./App.css";
import Top from "./pages/Top";
import ArticlePage from "./pages/ArticlePage";
import Contact from "./pages/Contact"
import { Routes, Route } from "react-router";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Top />} />
      <Route path="/posts/:id" element={<ArticlePage />} />
      <Route path='/contact' element={<Contact />} />
    </Routes>
  );
}

export default App;
