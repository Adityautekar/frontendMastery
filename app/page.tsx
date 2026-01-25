"use client";
import ExperienceTimeline from "@/components/FeatureSection/Timeline";
import HeroSection from "@/components/HeroSection/HeroSection";
import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import FrontendStack from "@/components/TerminalSection/FrontendStack";
import BackendStack from "@/components/TerminalSection/BackendStack";
import UtilityStack from "@/components/TerminalSection/UtilityStack";

const experiences = [
  {
    title: "Saraswati College of Engineering",
    year: "2020 - 2024",
    description:
      "Completed B.Tech while building strong foundations in DSA, Python, Web Development, React, SQL/NoSQL, and projects that led to my first campus placement.",
  },
  {
    title: "Vistaar Technologies",
    year: "2024",
    description:
      "Worked in the core WebUI framework team on DevWorkspace and User Management System. Debugged critical bugs, worked with large codebases, JavaScript logic, and Ext.js.",
  },
  {
    title: "Digi-Safari",
    year: "2025",
    description:
      "Led frontend development, built AI-powered LMS and hands-on lab platform, optimized SEO and performance, and researched AI agents for roadmap generation.",
  },
];

type TerminalLine = {
  type: "prompt" | "output";
  text: string;
};

const ROOT = ": aditya\\portfolio";
const FOLDERS: Record<string, string[]> = {
  portfolio: ["mySkills"],
  mySkills: ["frontend", "backend", "utils"]
};

export default function Home() {
  const [path, setPath] = useState<string>("portfolio");
  const [folder, setFolder] = useState<string>("");
  const [cmdText, setCmdText] = useState<string>("");
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "prompt", text: `${ROOT} >` }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const getPrompt = () => {
    return `${ROOT}${path !== "portfolio" ? `\\${path}` : ""} >`;
  };

  const print = (text: string) => {
    setLines((prev) => [...prev, { type: "output", text }]);
  };

  const newPrompt = () => {
    setLines((prev) => [...prev, { type: "prompt", text: getPrompt() }]);
  };

 const handleCommand = (cmd: string) => {
  const clean = cmd.trim().toLowerCase();

  if (!clean) {
    newPrompt();
    return;
  }

  // HELP
  if (clean === "help") {
    print("Available commands:");
    print("help - Show this message");
    print("ls - List directory");
    print("cd mySkills - Enter skills folder");
    print("cd .. - Go back");
    print("open frontend | backend | utility - Open skill file");
    print("clear - Clear terminal");
    newPrompt();
    return;
  }

  // CLEAR
  if (clean === "clear") {
    setLines([{ type: "prompt", text: getPrompt() }]);
    setFolder("");
    return;
  }

  // LIST
  if (clean === "ls") {
    const contents = FOLDERS[path] || [];
    print(contents.join("   ") || "Empty directory");
    newPrompt();
    return;
  }

  // CD
  if (clean.startsWith("cd")) {
    const target = clean.split(" ")[1];

    if (target === "..") {
      setPath("portfolio");
      setFolder("");
      newPrompt();
      return;
    }

    if (target === "myskills") {
      setPath("mySkills");
      newPrompt();
      return;
    }

    print(`The system cannot find the path specified: ${target}`);
    newPrompt();
    return;
  }

  // OPEN FILE
  if (clean.startsWith("open")) {
    if (path !== "mySkills") {
      print("You must be inside mySkills to open files.");
      newPrompt();
      return;
    }

    const target = clean.split(" ")[1];

    if (target === "frontend") {
      setFolder("frontend");
      print("Opening Frontend.tsx...");
      newPrompt();
      return;
    }

    if (target === "backend") {
      setFolder("backend");
      print("Opening Backend.tsx...");
      newPrompt();
      return;
    }

    if (target === "utils") {
      setFolder("utils");
      print("Opening Utils.tsx...");
      newPrompt();
      return;
    }

    print(`File not found: ${target}`);
    newPrompt();
    return;
  }

  // UNKNOWN
  print(`'${clean}' is not recognized as a command.`);
  newPrompt();
};


  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Echo typed command
    setLines((prev) => [
      ...prev,
      { type: "output", text: `> ${cmdText}` }
    ]);

    handleCommand(cmdText);
    setCmdText("");
  };

  return (
    <>
      <main className="flex min-h-screen items-center flex-col font-san bg-black">
        <HeroSection />
        <div className="w-full min-h-screen pt-20 bg-black">
          <div className="max-w-6xl m-auto">
            <h2 className="text-3xl text-white/30 font-bold mb-30">
              My Journey
            </h2>
            <div className="">
              <ExperienceTimeline />
            </div>
          </div>
        </div>
        <div className="w-full min-h-screen pt-20 bg-black">
          <div className="max-w-6xl m-auto">
            <h2 className="text-3xl text-white/30 font-bold mb-10">
              My Development Toolkit
            </h2>
            <div
              className="w-full border-2 p-1 rounded-2xl"
              style={{ height: "75vh" }}
            >
              <div
                className="w-full border-2 border-b-0 rounded-t-xl"
                style={{ height: "30px" }}
              ></div>
              <div
                className="w-full grid grid-cols-2 grid-rows-3 border-2 rounded-b-xl"
                style={{ height: "calc(100% - 30px)" }}
              >
                <div className="col-span-1 row-span-2 grid grid-cols-3 border-2 border-indigo-200">
                  <div className="col-span-1 bg-gray-400/10">
                    <div className="w-full h-6 bg-gray-400/10"></div>
                    <ul className="pl-4 pt-2">
                      <li className="">
                        <span className="text-white">portfolio </span>
                      </li>
                      <li className="pl-5">
                        <span className="text-white">mySkills </span>
                      </li>
                      <li className="pl-10">
                        <span className="text-white">frontend.jsx</span>
                      </li>
                      <li className="pl-10">
                        <span className="text-white">backend.jsx</span>
                      </li>
                      <li className="pl-10">
                        <span className="text-white">utils.jsx</span>
                      </li>
                      <li className="pl-5">
                        <span className="text-white">aboutMe</span>
                      </li>
                      <li className="pl-5">
                        <span className="text-white">myJourney</span>
                      </li>
                      <li className="pl-5">
                        <span className="text-white">contact</span>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-span-1 row-span-3 border-2 border-indigo-200">
                  <div className="w-full h-5 bg-gray-400/20"></div>
                  {folder === "frontend" && <FrontendStack />}
                  {folder === "backend" && <BackendStack />}
                  {folder === "utils" && <UtilityStack />}
                </div>
                <div className="col-span-1 row-span-1 border-2 border-indigo-200">
                  <div className="w-full h-5 bg-gray-400/20"></div>
                  <div className="h-30 overflow-y-auto p-4">
                    {lines.map((line, i) => (
                      <div key={i} className="leading-relaxed">
                        {line.type === "prompt" ? (
                          <span className="text-indigo-400 text-sm line-clamp-1">{line.text}</span>
                        ) : (
                          <span className="text-white text-sm">{line.text}</span>
                        )}
                      </div>
                    ))}
                    <div ref={bottomRef} />
                  </div>

                  {/* INPUT */}
                  <form
                    onSubmit={handleSubmit}
                    className="flex items-center px-4 pb-4"
                  >
                    <span className="text-indigo-400 mr-2 text-sm">{getPrompt()}</span>
                    <input
                      autoFocus
                      type="text"
                      maxLength={50}
                      value={cmdText}
                      onChange={(e) => setCmdText(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-sm text-green-400 placeholder:text-indigo-200"
                      placeholder="type a command..."
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
