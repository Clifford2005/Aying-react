import "./styles/index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";

import PortfolioLayout from "./pages/layout";

import { Home } from "./pages/portfolio/home/home";
import { AboutPage } from "./pages/portfolio/about/about";
import { AskQuestionPage } from "./feature/AskQuestion/AskQuestion";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/ask-question" element={<AskQuestionPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)