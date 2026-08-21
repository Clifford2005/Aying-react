import profileImage from "@/assets/Clifford.jpg";
import { contactInfo } from "../home/content/urls/urls";
import { education, skillGroups, journey, futureGoals } from "./Informations.tsx";

export function AboutPage() {
    return (
        <main className="min-h-screen bg-neutral-950 text-neutral-100">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-10">
                <header className="mb-12 md:mb-16">
                    <p className="text-center text-xl font-semibold uppercase tracking-[0.32em] text-blue-400">
                        My Qoute!!
                    </p>
                    <h1 className="text-center font-semibold text-[35px] font-mono ">
                       EVERY LINE OF CODE IS A STEP TOWARDS A BETTER DESIGN.
                    </h1>
                </header>

                <section
                    aria-labelledby="about-story"
                    className="grid items-center gap-8 rounded-4xl border border-neutral-800 bg-neutral-900/60 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.65)] backdrop-blur-sm sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10"
                >
                    <div>
                        <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
                            About Me
                        </p>
                        <h2 id="about-story" className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                            I'm Clifford Aying, a BSIT student and frontend developer with a passion for clean interfaces.
                        </h2>

                        <div className="mt-6 space-y-5 text-base leading-8 text-neutral-300">
                            <p>
                                I am a developer with a strong interest in technology, design, and building digital experiences that feel intuitive and polished.
                                My journey started with curiosity: I wanted to understand how websites and applications work, and that curiosity led me to explore programming, UI design, and frontend development.
                            </p>
                            <p>
                                What excites me most is the mix of logic and creativity. I enjoy turning ideas into interfaces that are not only functional but also easy to use and visually thoughtful.
                                As a student, I continue learning through projects, experimentation, and self-directed practice while building a stronger foundation in modern web development.
                            </p>
                            <p>
                                I am currently learning more about React, TypeScript, responsive design, and scalable frontend architecture. I want to keep growing as a developer and eventually contribute to projects that are meaningful, well-crafted, and helpful to people.
                            </p>
                        </div>

                        <div className="mt-8 grid gap-3 sm:grid-cols-3">
                            <div className="rounded-2xl border border-neutral-800 bg-neutral-950/70 p-4">
                                <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">Focus</p>
                                <p className="mt-2 text-lg font-semibold text-white">Frontend</p>
                            </div>
                            <div className="rounded-2xl border border-neutral-800 bg-neutral-950/70 p-4">
                                <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">Learning</p>
                                <p className="mt-2 text-lg font-semibold text-white">React + TS</p>
                            </div>
                            <div className="rounded-2xl border border-neutral-800 bg-neutral-950/70 p-4">
                                <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">Goal</p>
                                <p className="mt-2 text-lg font-semibold text-white">Build Better</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 -z-10 rounded-4xl bg-blue-500/10 blur-3xl" aria-hidden="true" />
                        <div className="overflow-hidden rounded-4xl border border-neutral-800 bg-neutral-950 p-3 shadow-[0_25px_60px_rgba(59,130,246,0.15)]">
                            <img
                                src={profileImage}
                                alt="Clifford Aying portrait"
                                className="h-105 w-full rounded-[1.4rem] object-cover object-center"
                            />
                        </div>
                        <div className="mt-4 rounded-2xl border border-blue-900/60 bg-blue-950/30 p-4 text-sm text-blue-100">
                            BSIT Student • Frontend Developer • Problem Solver
                        </div>
                    </div>
                </section>

                <section id="education" aria-labelledby="education-heading" className="mt-20">
                    <div className="mb-8 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-400">Education</p>
                            <h2 id="education-heading" className="mt-3 text-3xl font-bold text-white">
                                Academic background
                            </h2>
                        </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        {education.map((item) => (
                            <article
                                key={`${item.school}-${item.period}`}
                                className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6 transition-transform duration-200 hover:-translate-y-1 hover:border-blue-500/40"
                            >
                                <div className="mb-4 flex items-center justify-between gap-3">
                                    <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                                        {item.period}
                                    </span>
                                </div>
                                <h3 className="text-xl font-semibold text-white">{item.school}</h3>
                                <p className="mt-2 text-base font-medium text-blue-300">{item.program}</p>
                                <p className="mt-4 text-sm leading-7 text-neutral-300">{item.details}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="skills" aria-labelledby="skills-heading" className="mt-20">
                    <div className="mb-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-400">Skills</p>
                        <h2 id="skills-heading" className="mt-3 text-3xl font-bold text-white">
                            Tools, technologies, and strengths
                        </h2>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-3">
                        {skillGroups.map((group) => (
                            <article
                                key={group.title}
                                className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6"
                            >
                                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-full border border-neutral-700 bg-neutral-950 px-3 py-1.5 text-sm text-neutral-200 transition-colors duration-200 hover:border-blue-500/60 hover:text-blue-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="journey" aria-labelledby="journey-heading" className="mt-20">
                    <div className="mb-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-400">My Journey</p>
                        <h2 id="journey-heading" className="mt-3 text-3xl font-bold text-white">
                            How I've grown in technology
                        </h2>
                    </div>

                    <div className="relative space-y-6 before:absolute before:bottom-0 before:left-5 before:top-0 before:w-px before:bg-neutral-800">
                        {journey.map((item, index) => (
                            <article key={item.title} className="relative pl-14">
                                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-blue-500/40 bg-blue-500/10 text-sm font-bold text-blue-300">
                                    {index + 1}
                                </div>
                                <div className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-5">
                                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-neutral-300">{item.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section id="goals" aria-labelledby="goals-heading" className="mt-20">
                    <div className="mb-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-blue-400">Goals</p>
                        <h2 id="goals-heading" className="mt-3 text-3xl font-bold text-white">
                            What I'm working toward
                        </h2>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {futureGoals.map((goal) => (
                            <article
                                key={goal.label}
                                className="rounded-3xl border border-neutral-800 bg-neutral-900/60 p-6"
                            >
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">{goal.label}</p>
                                <p className="mt-4 text-sm leading-7 text-neutral-300">{goal.text}</p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-8 rounded-3xl border border-blue-900/60 bg-blue-950/20 p-6 text-center">
                        <p className="text-sm uppercase tracking-[0.2em] text-blue-300">Next step</p>
                        <h3 className="mt-3 text-2xl font-bold text-white">Focused on making sites that don't just function, but look and feel great.</h3>
                        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                            <a
                                href="/"
                                className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                            >
                                Back to Home
                            </a>
                            <a
                                href={contactInfo.gmail}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-neutral-100 transition-colors hover:border-blue-500 hover:text-blue-300"
                            >
                                Contact Me
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
