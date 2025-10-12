import SectionTitleDescription from "../common/SectionTitleDescription";
import { ContactLeftCard } from "./ContactLeftCard";
import { ContactRightCard } from "./ContactRightCard";



export default function ContactUsSection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-28 md:mt-36 px-4 xl:px-0">
            <div >
                <SectionTitleDescription
                    title={"আমাদের সাথে "}
                    colorTitle={"যোগাযোগ করুন"}
                    des={"আপনার আইডিয়া শেয়ার করুন, আমরা তা বাস্তবে রূপ দিতে সাহায্য করব ইন শা আল্লাহ । যোগাযোগ করুন যেকোনো উপায়ে—ইমেল, ফোন বা ফর্মের মাধ্যমে।"}
                >
                </SectionTitleDescription>

            </div>
            <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 ">
                <div className="w-full lg:w-1/2">
                    <ContactLeftCard />
                </div>
                <div className="w-full lg:w-1/2">
                    <ContactRightCard />
                </div>
            </div>
        </div>
    )
}