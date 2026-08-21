import React from "react";
import { facebookUrl, instagramUrl, tiktokUrl } from "../urls/urls";

export interface SocialPlatform {
    platform: string;
    username: string;
    description: string;
    url: string;
    badgeColor: string;
    hoverGlow: string;
    icon: React.ReactNode;
}

export const socialData: SocialPlatform[] = [
    {
        platform: "GitHub",
        username: "@Clifford2005",
        description:
            "Check out my open-source repositories, portfolio source code, and active commits.",
        url: "https://github.com/Clifford2005",
        badgeColor: "bg-purple-500/10 text-purple-300 border-purple-500/30",
        hoverGlow:
            "group-hover:border-purple-400/80 group-hover:shadow-[0_20px_40px_rgba(168,85,247,0.35)]",
        icon: (
            <svg
                className="w-4 h-4 fill-current text-purple-400 group-hover:scale-125 transition-transform duration-300"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
    },
    {
        platform: "Facebook",
        username: "@Clifford Aying",
        description:
            "Connect with me for personal updates, dev thoughts, and networking.",
        url: facebookUrl,
        badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
        hoverGlow:
            "group-hover:border-blue-400/80 group-hover:shadow-[0_20px_40px_rgba(59,130,246,0.35)]",
        icon: (
            <svg
                className="w-4 h-4 fill-current text-blue-500 group-hover:scale-125 transition-transform duration-300"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
        ),
    },
    {
        platform: "Instagram",
        username: "@fordie_026",
        description:
            "Visual logs, UI previews, and behind-the-scenes of my projects.",
        url: instagramUrl,
        badgeColor: "bg-pink-500/10 text-pink-400 border-pink-500/30",
        hoverGlow:
            "group-hover:border-pink-400/80 group-hover:shadow-[0_20px_40px_rgba(236,72,153,0.35)]",
        icon: (
            <svg
                className="w-4 h-4 fill-current text-pink-500 group-hover:scale-125 transition-transform duration-300"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
        ),
    },
    {
        platform: "TikTok",
        username: "@itsmecliff_",
        description: "Short web dev tips, UI animations, and coding snippets.",
        url: tiktokUrl,
        badgeColor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
        hoverGlow:
            "group-hover:border-cyan-400/80 group-hover:shadow-[0_20px_40px_rgba(6,182,212,0.35)]",
        icon: (
            <svg
                className="w-4 h-4 fill-current text-cyan-400 group-hover:scale-125 transition-transform duration-300"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path d="M12.525.001h-3.28c-.012 3.193-1.258 5.485-3.69 6.12-.898.232-1.802.247-2.693.003V9.58c1.843.34 3.633.02 5.068-1.077v7.502c0 3.328-2.697 6.025-6.025 6.025s-6.025-2.697-6.025-6.025c0-3.13 2.385-5.703 5.46-5.992v-3.32C1.724 6.98 0 9.296 0 12.03 0 15.875 3.125 19 6.97 19c3.845 0 6.97-3.125 6.97-6.97V6.892c1.472 1.055 3.252 1.637 5.09 1.652V5.263c-1.895-.015-3.615-.812-4.88-2.14C13.23 2.185 12.54 1.14 12.525 0z" />
            </svg>
        ),
    },
];

interface SocialCardProps {
    social: SocialPlatform;
}

export const SocialCard: React.FC<SocialCardProps> = ({ social }) => {
    return (
        <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`
        group relative block p-5 rounded-2xl overflow-hidden
        bg-neutral-900/60 hover:bg-neutral-800/90
        border border-neutral-800/80
        transform-gpu hover:scale-[1.05] hover:-translate-y-2.5
        hover:z-30
        transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
        ${social.hoverGlow}
        focus:outline-none focus:ring-2 focus:ring-blue-500/50
      `}
        >
            {/* Top Border Accent Light Line on Hover */}
            <div className="absolute top-0 inset-x-0 h-0.5 bg-linear-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* Subtle Glass Surface Glow */}
            <div className="absolute inset-0 bg-linear-to-b from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <div className="relative z-10 space-y-3.5">
                {/* Header Section */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2.5 rounded-xl bg-neutral-800/80 border border-neutral-700/60 shrink-0 group-hover:bg-neutral-700/80 group-hover:border-neutral-600/80 transition-all duration-300">
                            {social.icon}
                        </div>

                        <div className="min-w-0">
                            <h3 className="text-sm font-bold text-neutral-200 group-hover:text-white transition-colors duration-200 truncate">
                                {social.platform}
                            </h3>
                            <p className="text-xs text-neutral-400 group-hover:text-neutral-200 transition-colors duration-200 truncate">
                                {social.username}
                            </p>
                        </div>
                    </div>

                    <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 group-hover:scale-105 transition-transform duration-300 ${social.badgeColor}`}
                    >
                        {social.platform}
                    </span>
                </div>

                {/* Description Text */}
                <p className="text-xs text-neutral-400 group-hover:text-neutral-200 leading-relaxed transition-colors duration-200">
                    {social.description}
                </p>

                {/* Action Button Indicator */}
                <div className="pt-2.5 flex items-center justify-end border-t border-neutral-800/80 group-hover:border-neutral-700/80 transition-colors duration-300">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-400 group-hover:text-blue-400 transition-colors duration-200">
                        View Profile
                        <span className="transform group-hover:translate-x-5 transition-transform duration-300">
                            →
                        </span>
                    </span>
                </div>
            </div>
        </a>
    );
};