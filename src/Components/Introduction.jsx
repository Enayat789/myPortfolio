import { useState } from "react";
import { FiCheck, FiCopy, FiDownload } from "react-icons/fi";
import SocialLinks from "./ui/SocialLinks";

const codeString = `const developer = {
  name: "Enayatullah",
  role: "Frontend Developer",
  skills: ["React", "JavaScript", "Tailwind"],
  focus: "Responsive & Clean UI",
  availableForHire: true,
};`;

export default function Introduction() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="home"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:py-16 md:py-20 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-8 overflow-hidden"
    >
      {/* Introduction Text */}
      <div className="w-full md:w-[54%] flex flex-col items-center md:items-start text-center md:text-left gap-5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium text-pink-200 bg-gray-900/90 border border-gray-800">
          <span className="h-2 w-2 rounded-full bg-pink-500 animate-pulse" />
          Frontend Developer
        </span>

        <div className="flex flex-col gap-2">
          <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-300">
            Hi, I am
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-400 to-indigo-500 pb-1">
            Enayatullah
          </h1>
          {/* <p className="text-base sm:text-lg md:text-xl font-light text-gray-400 leading-relaxed max-w-xl pt-1">
            Building responsive, modern, and user-focused web interfaces with{" "}
            <span className="text-gray-200 font-medium">React.js</span>,{" "}
            <span className="text-gray-200 font-medium">JavaScript</span>, and{" "}
            <span className="text-gray-200 font-medium">Tailwind CSS</span>.
          </p> */}
        </div>

        {/* Social Media Links */}
        <div className="flex items-center gap-3 pt-1">
          {/* <span className="text-xs uppercase tracking-wider text-gray-500">
            Connect
          </span> */}
          <SocialLinks />
        </div>

        {/* Hero Actions */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-medium text-white bg-gradient-to-r from-pink-500 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 shadow-lg shadow-pink-500/25 transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Get Resume</span>
            <FiDownload className="text-base" />
          </button>

          {/* <a
            href="#projects"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-medium text-gray-200 bg-gray-900/90 hover:bg-gray-800 border border-gray-700 hover:border-pink-500/60 transition-all duration-200"
          >
            <span>View Projects</span>
            <FiArrowRight className="text-base text-pink-400 transition-transform duration-200 group-hover:translate-x-1" />
          </a> */}
        </div>


      </div>

      {/* Code Snippet Card */}
      <div className="w-full md:w-[48%] flex items-center justify-center">
        <div className="group relative w-full max-w-md rounded-2xl p-[1.5px] bg-gradient-to-br from-pink-500/60 via-purple-500/25 to-indigo-500/60 shadow-[0_0_50px_-15px_rgba(236,72,153,0.35)] transition-all duration-500 hover:shadow-[0_0_65px_-10px_rgba(236,72,153,0.5)]">
          {/* Outer ambient halo */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-full bg-gradient-to-tr from-pink-500/20 via-purple-500/15 to-indigo-600/25 blur-3xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
          />

          <div className="relative w-full rounded-[15px] overflow-hidden bg-gradient-to-b from-gray-900/95 via-gray-950 to-black">
            {/* Editor Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800/80 bg-gray-950/90">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-gray-400">
                  developer.js
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy code snippet"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono text-gray-300 bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-pink-500/50 transition-colors duration-200"
              >
                {copied ? (
                  <>
                    <FiCheck className="text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="text-gray-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Code Body */}
            <pre className="p-4 sm:p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-gray-200">
              <code>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">1</span>
                  <span>
                    <span className="text-pink-400">const</span>{" "}
                    <span className="text-indigo-300">developer</span>{" "}
                    <span className="text-gray-400">=</span>{" "}
                    <span className="text-gray-400">{"{"}</span>
                  </span>
                </span>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">2</span>
                  <span className="pl-4">
                    <span className="text-purple-300">name</span>
                    <span className="text-gray-400">:</span>{" "}
                    <span className="text-emerald-300">&quot;Enayatullah&quot;</span>
                    <span className="text-gray-400">,</span>
                  </span>
                </span>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">3</span>
                  <span className="pl-4">
                    <span className="text-purple-300">role</span>
                    <span className="text-gray-400">:</span>{" "}
                    <span className="text-emerald-300">&quot;Frontend Developer&quot;</span>
                    <span className="text-gray-400">,</span>
                  </span>
                </span>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">4</span>
                  <span className="pl-4">
                    <span className="text-purple-300">skills</span>
                    <span className="text-gray-400">:</span>{" "}
                    <span className="text-gray-400">[</span>
                    <span className="text-emerald-300">&quot;React&quot;</span>
                    <span className="text-gray-400">,</span>{" "}
                    <span className="text-emerald-300">&quot;JavaScript&quot;</span>
                    <span className="text-gray-400">,</span>{" "}
                    <span className="text-emerald-300">&quot;Tailwind&quot;</span>
                    <span className="text-gray-400">],</span>
                  </span>
                </span>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">5</span>
                  <span className="pl-4">
                    <span className="text-purple-300">focus</span>
                    <span className="text-gray-400">:</span>{" "}
                    <span className="text-emerald-300">&quot;Responsive &amp; Clean UI&quot;</span>
                    <span className="text-gray-400">,</span>
                  </span>
                </span>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">6</span>
                  <span className="pl-4">
                    <span className="text-purple-300">availableForHire</span>
                    <span className="text-gray-400">:</span>{" "}
                    <span className="text-amber-300">true</span>
                    <span className="text-gray-400">,</span>
                  </span>
                </span>
                <span className="flex gap-4">
                  <span className="select-none text-gray-600 w-4 text-right">7</span>
                  <span className="text-gray-400">{"};"}</span>
                </span>
              </code>
            </pre>

            {/* Editor Status Bar */}
            <div className="px-4 py-2.5 border-t border-gray-800/80 bg-gray-950/90 flex items-center justify-between text-[11px] font-mono text-gray-500">
              <span className="inline-flex items-center gap-1.5 text-gray-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Ready to build
              </span>
              <span>UTF-8 • JavaScript</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
