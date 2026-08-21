import { NavLink } from "react-router";
import { socialData } from "../../pages/portfolio/home/content/social/social";
import { contactInfo } from "../../pages/portfolio/home/content/urls/urls";

export default function Footer() {
  const year = new Date().getFullYear();

  // pick social platforms to show in footer (reuse existing data/icons)
  const footerSocial = socialData.filter((s) =>
    ["GitHub", "Facebook", "Instagram", "TikTok"].includes(s.platform)
  );

  return (
    <footer
      className="bg-neutral-950 text-neutral-300 border-t border-neutral-800"
      aria-labelledby="site-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Branding */}
          <div>
            <h2 id="site-footer" className="text-lg font-extrabold text-white">
              Clifford Aying
            </h2>
            <p className="mt-2 text-sm text-neutral-400 max-w-md">
              Frontend Developer & UI enthusiast focused on building clean,
              accessible web interfaces and delightful user experiences.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="flex flex-col sm:flex-row gap-6 md:justify-center">
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <NavLink to="/" className="hover:text-white transition-colors">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="hover:text-white transition-colors">
                  About
                </NavLink>
              </li>
              <li>
                <a href="/#projects" className="hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="/#skills" className="hover:text-white transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href={contactInfo.gmail} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Social & Contact */}
          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-3">
              {footerSocial.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${s.platform}`}
                  className="p-2 rounded-lg bg-neutral-900/40 hover:bg-neutral-800 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <span className="sr-only">{s.platform}</span>
                  <div className="w-5 h-5 text-current">{s.icon}</div>
                </a>
              ))}
            </div>

            <div className="text-xs text-neutral-500">
              <div>Contact options:</div>
              <div className="mt-1 flex gap-3">
                <a href={contactInfo.gmail} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Email
                </a>
                <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500">
          <p>© {year} Clifford Aying. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Built with React • Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
