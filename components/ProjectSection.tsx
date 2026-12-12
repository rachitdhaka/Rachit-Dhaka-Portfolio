import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { featuredProjects, type Project } from "@/lib/projects";
import { Heading } from "./ui/Heading";
import { Button } from "./ui/button";
import { ScrollStagger } from "./ScrollStagger";

export function ProjectGrid({
  projects: items,
  titleLevel = "h3",
}: {
  projects: readonly Project[];
  titleLevel?: "h2" | "h3";
}) {
  const Title = titleLevel;
  return (
    <ScrollStagger className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      {items.map((project) => (
        <article className="portfolio-project" key={project.id} data-scroll-item>
          <a className="project-preview" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
            <Image src={project.thumbnail} alt="" sizes="(max-width: 650px) 100vw, 360px" />
          </a>
          <div className="project-details">
            <div className="project-heading">
              <Title><a href={project.url} target="_blank" rel="noreferrer">{project.name}<ArrowUpRight size={17} aria-hidden="true" /></a></Title>
              <a className="project-source" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} source on GitHub`}>
                <Github size={18} aria-hidden="true" />
              </a>
            </div>
            <p>{project.detail}</p>
            <ul className="project-tech" aria-label="Technologies">
              {project.techStack.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </div>
        </article>
      ))}
    </ScrollStagger>
  );
}

export function ProjectSection() {
  return (
    <div className="px-2 py-4 mt-10">
      <Heading>Projects</Heading>
      <div className="flex flex-col items-center">
        <ProjectGrid projects={featuredProjects} />
        <Button asChild variant="secondary" className="mt-5 w-full md:w-auto">
          <Link href="/projects">Show All Projects</Link>
        </Button>
      </div>
    </div>
  );
}
