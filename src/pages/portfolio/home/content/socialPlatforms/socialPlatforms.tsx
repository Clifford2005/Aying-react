import picturebg from "@/assets/Clifford.jpg";
import { type SocialPlatform } from "../social/social";

export function SocialCard({ social }: { social: SocialPlatform }) {
    return (
        <article
            className={`group relative bg-neutral-900/60 backdrop-blur-xl border border-neutral-800/80 rounded-2xl p-3.5 md:p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${social.hoverGlow}`}
        >
            <div className="flex items-center gap-3.5 w-full sm:w-auto">
                <div className="relative shrink-0">
                    <img
                        src={picturebg}
                        alt={`${social.platform} profile picture`}
                        className="w-12 h-12 md:w-13 md:h-13 rounded-2xl object-cover border border-neutral-700/60 shadow-md group-hover:border-neutral-500 transition-colors"
                    />
                    <div className="absolute -bottom-1 -right-1 p-1 bg-neutral-950/90 rounded-lg border border-neutral-800 backdrop-blur-md">
                        {social.icon}
                    </div>
                </div>

                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                        <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase tracking-wider ${social.badgeColor}`}
                        >
                            {social.platform}
                        </span>
                        <span className="text-xs md:text-sm font-bold text-neutral-100 truncate">
                            {social.username}
                        </span>
                    </div>
                    <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                        {social.description}
                    </p>
                </div>
            </div>

            <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${social.platform} profile (${social.username})`}
                className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 bg-neutral-800/80 hover:bg-blue-600 text-neutral-200 hover:text-white text-xs font-semibold px-3.5 py-2 rounded-xl border border-neutral-700/80 hover:border-blue-500 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-neutral-950"
            >
                <span>View Profile</span>
                <svg
                    className="w-3.5 h-3.5 fill-none stroke-current"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                </svg>
            </a>
        </article>
    );
}