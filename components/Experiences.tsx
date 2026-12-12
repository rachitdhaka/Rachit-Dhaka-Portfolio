"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import gfg from "@/public/Images/gfglogo.png";
import ck from "@/public/Images/ck.jpeg";
import vp from "@/public/Images/VARTAA.png";
import WorkingBadge from "./WorkingBadge";
import { ScrollStagger } from "./ScrollStagger";

const toolIcons = {
  "Next.js": "/technology/nextjs.svg",
  React: "/technology/react.svg",
  "Pi Agent": "/technology/pi.svg",
};

interface Experience {
  id: number;
  name: string;
  position: string;
  logo: string | StaticImageData;
  link?: string;
  sd: string;
  ed: string;
  currentWorking: boolean;
  location?: string;
  tools?: readonly (keyof typeof toolIcons)[];
  roles?: readonly { title: string; dates: string; current?: boolean }[];
  project?: { name: string; description: string };
  accomplishments?: readonly string[];
}

const experienceData: Experience[] = [
  {
    id: 4,
    name: "Microland",
    position: "Software Developer · AICOE Team",
    location: "Bengaluru, India",
    tools: ["Next.js", "React", "Pi Agent"],
    roles: [
      { title: "Engineer Trainee", dates: "Aug – Oct 2026" },
      { title: "Software Developer · AICOE Team", dates: "Nov 2026 – Present", current: true },
    ],
    project: {
      name: "Foundry",
      description: "Designed and built the agent orchestration platform several internal teams use to move manual work to AI. Teams describe workflows in conversation to build repeatable LLM pipelines with tool and database access.",
    },
    logo: "https://www.microland.com/assets/images/favicon.png",
    link: "https://www.microland.com/",
    sd: "Aug 2026",
    ed: "Present",
    currentWorking: true,
  },
  {
    id: 1,
    name: "GeeksForGeeks SRM RMP",
    position: "Mentor - Core Member : Head of Operations",
    link: "https://gfgsrmrmp.vercel.app/",
    logo: gfg,
    location: "Chennai, India",
    accomplishments: [
      "Founded the GeeksforGeeks student chapter at SRM Ramapuram and organized workshops, events, and coding sessions.",
      "Led sessions on data structures and algorithms, competitive programming, and placement preparation.",
    ],
    sd: "Aug 2024",
    ed: "Apr 2025",
    currentWorking: false,
  },
  {
    id: 2,
    name: "Vartalaap Podcast",
    position: "Host & Co-Founder",
    link: "https://www.youtube.com/@Vartalaap-Podcast",
    logo: vp,
    sd: "Dec 2023",
    ed: "Mar 2024",
    currentWorking: false,
  },
  {
    id: 3,
    name: "Code Kraftors",
    position: "Web3 Domain Member",
    logo: ck,
    sd: "Nov 2022",
    ed: "Jul 2024",
    currentWorking: false,
  },
];

function ExperienceRow({ experience }: { experience: Experience }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `experience-details-${experience.id}`;
  const hasDetails = Boolean(
    experience.link || experience.tools?.length || experience.roles?.length || experience.project || experience.accomplishments?.length,
  );

  const summary = (
    <>
      <Image
        src={experience.logo}
        alt=""
        width={36}
        height={36}
        unoptimized={typeof experience.logo === "string"}
        className="size-9 rounded-lg border border-border bg-white object-cover"
      />
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-sm font-semibold">{experience.name}</span>
          {experience.currentWorking && <WorkingBadge />}
          {hasDetails && <ChevronRight className="experience-chevron size-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
        </span>
        <span className="mt-0.5 block text-sm text-muted-foreground">{experience.position}</span>
      </span>
      <span className="col-start-2 whitespace-nowrap text-xs tabular-nums text-muted-foreground sm:col-start-auto sm:text-right">
        {experience.sd} – {experience.ed}
        {experience.location && <span className="mt-1 block">{experience.location}</span>}
      </span>
    </>
  );

  return (
    <li data-scroll-item data-expanded={expanded}>
      {hasDetails ? (
        <button
          type="button"
          className="experience-summary cursor-pointer transition-colors hover:bg-muted/50"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((open) => !open)}
        >
          {summary}
        </button>
      ) : (
        <div className="experience-summary">{summary}</div>
      )}
      {hasDetails && (
        <div id={panelId} className="experience-panel" inert={!expanded}>
          <div className="min-h-0 overflow-hidden">
            <div className="mx-3 space-y-4 border-t border-border pt-4 pb-4 sm:mx-4">
              {!!experience.roles?.length && (
                <div>
                  <h3 className="mb-3 text-sm font-medium">Role timeline</h3>
                  <ol className="ml-1.5 border-s border-border">
                    {experience.roles.map((role) => (
                      <li key={role.title} className="relative ps-4 pb-3 last:pb-0">
                        <span
                          aria-hidden="true"
                          className={`absolute -start-1 top-1.5 size-2 rounded-full ring-4 ring-background ${role.current ? "bg-emerald-500" : "bg-muted-foreground/45"}`}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                          <span className="text-sm font-medium">{role.title}</span>
                          <span className="text-xs tabular-nums text-muted-foreground">{role.dates}</span>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {!!experience.tools?.length && (
                <div>
                  <h3 className="mb-2 text-sm font-medium">Technologies &amp; tools</h3>
                  <ul className="flex flex-wrap gap-2">
                    {experience.tools.map((tool) => (
                      <li key={tool} className="inline-flex items-center gap-2 rounded-md border border-dashed border-border px-2 py-1.5 text-xs text-muted-foreground">
                        <Image src={toolIcons[tool]} alt="" width={18} height={18} className="size-[18px] object-contain dark:brightness-110" />
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {experience.project && (
                <div className="rounded-lg border border-border bg-muted/35 p-3">
                  <h3 className="text-xs text-muted-foreground">Current project</h3>
                  <p className="mt-1 text-sm font-semibold">{experience.project.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{experience.project.description}</p>
                </div>
              )}
              {!!experience.accomplishments?.length && (
                <div>
                  <h3 className="mb-2 text-sm font-medium">What I’ve done</h3>
                  <ul className="list-disc space-y-1.5 pl-4 text-sm text-muted-foreground">
                    {experience.accomplishments.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
              {experience.link && (
                <a
                  href={experience.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm underline underline-offset-4"
                >
                  Visit {experience.name}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

export function Experiences() {
  return (
    <section className="px-2 mt-10" aria-labelledby="experience-heading">
      <h2 id="experience-heading" className="mb-4 text-2xl font-medium">Experience</h2>
      <ScrollStagger as="ul" className="divide-y divide-border rounded-xl border border-border">
        {experienceData.map((experience) => <ExperienceRow key={experience.id} experience={experience} />)}
      </ScrollStagger>
    </section>
  );
}
