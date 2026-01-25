"use client";
import DarkVeil from "@/components/DarkVeil";
import Link from "next/link";
import { useEffect, useState } from "react";

const HeroSection = () => {
  const myRoles = [
    "FRONTEND DEVELOPER",
    "MERN DEVELOPER",
    "WEB DEVELOPER",
    "YES, I AM SPIDERMAN",
  ];
  const [roleIndex, setRoleIndex] = useState(0);
  const [scribbledRole, setScribbledRole] = useState(myRoles[0]);
  const CHARS = "AbJ62/NS*La@$^bh7Q3U!+*@ayI9Ry5MX%^(0)1HCyBba[";
  useEffect(() => {
    let revealCount = 0;
    let scrambleInterval: number;
    let roleTimeout: number;

    const startAnimation = () => {
      const target = myRoles[roleIndex];
      revealCount = 0;

      scrambleInterval = window.setInterval(() => {
        revealCount += 1;

        const scrambled = target
          .split("")
          .map((char, i) => {
            if (i < revealCount) return char;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        setScribbledRole(scrambled);
      }, 60); // 30ms = smooth but efficient

      roleTimeout = window.setTimeout(() => {
        clearInterval(scrambleInterval);
        setScribbledRole(target);

        setRoleIndex((prev) => (prev + 1) % myRoles.length);
      }, 3000);
    };

    startAnimation();

    return () => {
      clearInterval(scrambleInterval);
      clearTimeout(roleTimeout);
    };
  }, [roleIndex]);
  return (
    <>
      {/* <div className="h-screen w-full absolute -z-10">
        <DarkVeil
          hueShift={-20}
          noiseIntensity={0}
          scanlineIntensity={0}
          speed={1}
          scanlineFrequency={1}
          warpAmount={4}
          resolutionScale={1}
        />
      </div> */}
      <div className="flex min-h-screen w-full max-w-6xl flex-col items-center justify-between sm:items-start">
        <div className="my-auto flex w-full justify-center sm:flex sticky top-5">
          <nav
            className="bg-white/5 px-8 py-2 rounded-4xl"
            style={{ backdropFilter: "blur(10px)" }}
          >
            <ul className="flex row gap-5 text-end">
              <li>
                <Link href={"#Journey"} className=" text-white">
                  Journey
                </Link>
              </li>
              <li>
                <Link href={"#Projects"} className=" text-white">
                  Projects
                </Link>
              </li>
              <li>
                <Link href={"#Skillset"} className=" text-white">
                  Skillset
                </Link>
              </li>
              <li>
                <Link href={"#Interest"} className=" text-white">
                  Interest
                </Link>
              </li>
              <li>
                <Link href={"#Connect"} className=" text-white">
                  Connect
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="my-auto w-full mb-30">
          <h1 className="text-7xl font-bold mb-5 text-indigo-300/25  mix-blend-luminosity">
            Hello, I'm
          </h1>
          <h1 className="text-7xl font-bold mb-10 text-indigo-300 mix-blend-luminosity">
            Aditya Utekar
          </h1>
          <h3 className="text-3xl font-bold text-white opacity-50">
            {scribbledRole}
          </h3>
        </div>
        <h3 className="text-white text-lg text-center mb-30 w-full">
          I bring UI/UX designs to life with code, crafting engaging web
          experiences that captivate users.
        </h3>
      </div>
    </>
  );
};

export default HeroSection;
