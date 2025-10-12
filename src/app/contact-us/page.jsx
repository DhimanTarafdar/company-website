import SectionTitleDescription from "@/components/common/SectionTitleDescription";
import ContactUsSection from "@/components/contact-us/ContactUsSection";
import ContactUs from "@/components/contact-us/ContactUsSection";
import { FaqSection } from "@/components/home/FaqSection";


export default function ContactUsPage() {
    return (
        <div className="">
            {/* contact us section */}
            <ContactUsSection></ContactUsSection>

            {/* faq section */}
            <FaqSection></FaqSection>
        </div>
    )
}
