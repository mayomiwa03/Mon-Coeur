import { BrowserRouter, Routes, Route } from "react-router-dom";
import Passcode from "./components/Passcode";
import OrbitPage from "./components/OrbitPage";
import GlobalStyle from "./components/style";
import Letter from "./components/Letter";

function App() {
  return (
    <BrowserRouter>
      <GlobalStyle />

      <Routes>
        <Route path="/" element={<Passcode />} />
        <Route path="/orbitImages" element={<OrbitPage />} />
        <Route path="/Letter" element={<Letter />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
