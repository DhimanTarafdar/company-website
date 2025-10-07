import ProjectCard from "@/components/projects/ProjectCard";


export default function ProjectsPage() {
    return (
        <div className="mt-28 max-w-screen-xl mx-auto">
            {/* cards container */}
            {/* justify-center items-center */}
            <div className="grid grid-cols-4 gap-8 justify-center items-center">
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
                <ProjectCard></ProjectCard>
            </div>
        </div>
    )
}
