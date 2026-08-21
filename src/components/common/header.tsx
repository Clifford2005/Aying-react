import { useState } from "react";
import { NavLink, useNavigate } from "react-router";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import profilePicture from "@/assets/Clifford.jpg";

const navigationItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();

  const closeMenu = () => setIsMenuOpen(false);

  const handleQuestionSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return;
    }

    navigate("/ask-question", {
      state: { question: trimmedQuestion },
    });

    setQuestion("");
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-blue-950 bg-black/90 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
        <div className="flex h-20 items-center gap-3 sm:gap-4">
          <div className="shrink-0">
            <NavLink to="/" className="block" onClick={closeMenu} aria-label="Go to home page">
              <img
                src={profilePicture}
                alt="Profile"
                className="h-11 w-11 rounded-full border border-neutral-700 object-cover sm:h-12 sm:w-12"
              />
            </NavLink>
          </div>

          <form onSubmit={handleQuestionSubmit} className="flex-1 min-w-0">
            <div className="mx-auto w-full max-w-xl">
              <Input
                type="text"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleQuestionSubmit(event as unknown as React.FormEvent<HTMLFormElement>);
                  }
                }}
                placeholder="Ask me a question..."
                aria-label="Ask me a question"
                className="h-11 rounded-full border border-neutral-700 bg-neutral-950/80 px-4 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </form>

          <nav className="hidden items-center gap-6 md:flex">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="text-base font-semibold text-white transition-colors hover:text-blue-400"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="md:hidden">
            <Button
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((previous) => !previous)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 p-0 text-xl text-white transition-colors hover:border-blue-500 hover:text-blue-400"
            >
              ☰
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-neutral-800 bg-neutral-950/95 px-4 py-4 md:hidden"
          >
            <ul className="space-y-3">
              {navigationItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={closeMenu}
                    className="block rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-base font-medium text-white transition-colors hover:border-blue-500 hover:text-blue-300"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink
                  to="/ask-question"
                  onClick={closeMenu}
                  className="block rounded-xl border border-neutral-800 bg-neutral-900/60 px-4 py-3 text-base font-medium text-white transition-colors hover:border-blue-500 hover:text-blue-300"
                >
                  Ask Me a Question
                </NavLink>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}