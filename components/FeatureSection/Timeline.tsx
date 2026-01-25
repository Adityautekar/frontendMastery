"use client";

import { useRef } from "react";

type Experience = {
  company: string;
  year: string;
  description: string;
};

const experiences: Experience[] = [
  {
    company: "Saraswati College of Engineering",
    year: "2020 - 2024",
    description:
      "I have completed my B.Tech from this college, despite being from Tier-3 college, i managed to get placed from campus after using all what i learned throughtout my degree. Everything helped me get my 1st job such as DSA, Python, Puzzle Solving, Web Dev, React, SQL/NoSQL, Projects and my grades definitely."
  },
  {
    company: "Vistaar Technologies",
    year: "2024",
    description:
      "I worked here in core webUI framework team, partly on projects like DevWorkspace and User Management System. Where I had resolved multiple critical bugs after debugging, analysing and coding an appropriate solution. Here i learned how big codebases can be debugged efficiently to find the exact code lines which cause the bugs and later fixing those logic. During my time in Vistaar, i worked on javascript functions and logic building. Also i learned about Ext.Js."
  },
  {
    company: "Digi-Safari",
    year: "2025",
    description:
      "I worked here as FrontEnd Engineer taking complete responsibilty of all frontend solely. I have created an AI powered and automated Learning Management System. I have also created a Hands-on lab environment with multiple features, empowered with AI assistant. I have created Digi-Safari's website ensuring web performance, SEO and scalability. I also worked on testing the application thinking on edge cases, ensuring the application meets business requirements. Deep research on AI Agents for a skill assessment tool and roadmap generation."
  }
];

export default function ExperienceTimeline() {
  return (
    <section>
      <div>
        {experiences.map((exp, index) => (
          <div className="h-70 grid grid-cols-12"
            key={index}
          >
            {/* LEFT */}
            <div className="col-span-5">
              <h3 className="text-white text-2xl">{exp.company}</h3>
              <span className="text-white text-2xl">{exp.year}</span>
            </div>

            {/* CENTER NODE */}
            <div className="bg-indigo-200"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%"
              }}
            />

            {/* RIGHT */}
            <div className="col-span-6">
              <p className="text-lg text-white">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
