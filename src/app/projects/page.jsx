import ContactUsSection from "@/components/contact-us/ContactUsSection";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectsSection from "@/components/projects/ProjectsSection";
import OurServicesSection from "@/components/services/OurServicesSection";


export default function ProjectsPage() {
    return (
        <div className="">
            {/* projects section */}
            <ProjectsSection></ProjectsSection>

            {/* our setvices section */}
            <OurServicesSection></OurServicesSection>

            {/* contact us section */}
            <ContactUsSection></ContactUsSection>
        </div>
    )
}
