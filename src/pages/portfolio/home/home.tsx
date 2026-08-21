import { useState } from "react";
import { SocialCard } from "./content/socialPlatforms/socialPlatforms";
import { socialData, type SocialPlatform } from "./content/social/social";
import { contactInfo } from "./content/urls/urls";
import ProjectButton, { Button } from "../../../components/ui/button";

export function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(contactInfo.phone);
    alert("Phone number copied to clipboard!");
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-6 md:p-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Hero Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-800/40 text-xs font-medium text-blue-400">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            BSIT Student & Frontend Developer
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-linear-to-b from-white via-blue-400 to-cyan-400 bg-clip-text text-transparent uppercase">
            KURIFODO
          </h1>

          <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-lg">
            Passionate Information Technology student focusing on web design, UI/UX creation, and building dynamic digital experiences.
          </p>

          <div className="flex items-center gap-3 pt-2">
            {/* Replaced broken button with ProjectButton component */}
            <ProjectButton />

            <button
              onClick={() => setIsContactOpen(true)}
              className="bg-white text-black px-6 py-2.5 rounded-xl hover:bg-neutral-800 hover:text-white border border-neutral-800 font-semibold text-sm transition-all duration-200 hover:scale-110"
            >
              Contact Me
            </button>
          </div>

          <div className="pt-6 border-t border-neutral-900 flex items-center gap-2 flex-wrap text-xs text-neutral-400 ">
            <span className="text-neutral-500 font-medium">Focus Areas:</span>
            <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800/80 hover:border-blue-500/80 hover:text-neutral-200 hover:shadow-[0_0_12px_rgba(59,130,246,0.35)] transition-all duration-300 cursor-default hover:scale-130">
              React
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800/80 hover:border-blue-500/80 hover:text-neutral-200 hover:shadow-[0_0_12px_rgba(59,130,246,0.35)] transition-all duration-300 cursor-default hover:scale-130">
              TypeScript
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800/80 hover:border-blue-500/80 hover:text-neutral-200 hover:shadow-[0_0_12px_rgba(59,130,246,0.35)] transition-all duration-300 cursor-default hover:scale-130">
              Tailwind CSS
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800/80 hover:border-blue-500/80 hover:text-neutral-200 hover:shadow-[0_0_12px_rgba(59,130,246,0.35)] transition-all duration-300 cursor-default hover:scale-130">
              UI/UX Design
            </span>
          </div>
        </div>

        {/* Right Social Cards Stack */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold tracking-wider text-neutral-400 uppercase">
              Social Profiles & Connect
            </span>
            <span className="text-xs font-medium text-blue-400">Active Online</span>
          </div>

          <div className="flex flex-col gap-3">
            {socialData.map((social: SocialPlatform) => (
              <SocialCard key={social.platform} social={social} />
            ))}
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {isContactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          onClick={() => setIsContactOpen(false)}
        >
          <div
            className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 w-full max-w-md space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <h3 className="text-base font-semibold text-white">Get in Touch</h3>
              <button
                onClick={() => setIsContactOpen(false)}
                className="text-neutral-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2">
              <a
                href={contactInfo.gmail}
                className="block p-3 rounded-xl bg-neutral-800/60 hover:bg-neutral-800 border border-neutral-700/60 text-sm text-neutral-200"
              >
                Email via Gmail →
              </a>
              <a
                href={contactInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-xl bg-neutral-800/60 hover:bg-neutral-800 border border-neutral-700/60 text-sm text-neutral-200"
              >
                Whatsapp →
              </a>
              <Button onClick={handleCopyPhone}>
                Click to copy: 09910658776 →
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}