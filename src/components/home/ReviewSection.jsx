import SectionTitleDescription from "../common/SectionTitleDescription";
import { ReviewMarquee } from "./ReviewMarquee";

export default function ReviewSection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-28  px-4 xl:px-0">
            {/* title and description */}
            <SectionTitleDescription
                title={"আমাদের "}
                colorTitle={"ক্লায়েন্টদের মতামত"}
                des={"বাংলাদেশ ও দেশের বাইরে বিভিন্ন ক্লায়েন্ট আমাদের সঙ্গে কাজ করে তাদের অনলাইন উপস্থিতি শক্তিশালী করেছে, ব্যবসার উন্নতি ত্বরান্বিত করেছে এবং স্থায়ী ফলাফল পেয়েছে।"}
            >
            </SectionTitleDescription>
            <div className="flex justify-center items-center">
                <ReviewMarquee></ReviewMarquee>
            </div>
        </div>
    );
}