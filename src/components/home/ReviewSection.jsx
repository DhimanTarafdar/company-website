import SectionTitleDescription from "../common/SectionTitleDescription";
import { ReviewMarquee } from "./ReviewMarquee";

export default function ReviewSection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-28  px-4 xl:px-0">
            {/* title and description */}
            <SectionTitleDescription
                title={"আমাদের "}
                colorTitle={"ক্লায়েন্টদের মতামত"}
                des={"বাংলাদেশ এবং বিশ্বের বিভিন্ন প্রান্তের ক্লায়েন্টরা আমাদের সাথে কাজ করে তাদের ডিজিটাল উপস্থিতি শক্তিশালী করেছে এবং ব্যবসায়িক লক্ষ্য অর্জন করেছে। তাদের আস্থা ও সন্তুষ্টিই আমাদের প্রকৃত সাফল্য।"}
            >
            </SectionTitleDescription>
            <div className="flex justify-center items-center">
                <ReviewMarquee></ReviewMarquee>
            </div>
        </div>
    );
}