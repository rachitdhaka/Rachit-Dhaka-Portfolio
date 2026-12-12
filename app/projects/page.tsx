import { Container } from "@/components/Container";
import { ProjectGrid } from "@/components/ProjectSection";
import { Heading } from "@/components/ui/Heading";
import { projects } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <Container>
      <div className="px-2 py-4 mt-10">
        <Heading>Projects</Heading>
        <ProjectGrid projects={projects} titleLevel="h2" />
      </div>
    </Container>
  );
}
