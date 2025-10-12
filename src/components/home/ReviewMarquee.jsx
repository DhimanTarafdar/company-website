import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";

const reviews = [
    {
        name: "Ethan Cole",
        body: "Exceptional service that truly transformed our business.",
        img: "/images/review-person-images/Ethan_Cole.jpg",
    },
    {
        name: "Dhiman Tarafdar",
        body: "Reliable, professional, and results-driven web solutions.",
        img: "/images/review-person-images/Dhiman_Tarafdar.jpg",
    },
    {
        name: "Don Pearson",
        body: "Innovative approach that exceeded our expectations.",
        img: "/images/review-person-images/Don_Pearson.jpg",
    },
    {
        name: "Md Maruf Ur Rahman",
        body: "Trusted partner for sustainable digital growth.",
        img: "/images/review-person-images/Md_Maruf_Ur_Rahman.jpg",
    },
    {
        name: "Andre Porto",
        body: "High-quality solutions with exceptional client support.",
        img: "/images/review-person-images/Andre_Porto.jpg",
    },
    {
        name: "Michael O'Brien",
        body: "Consistently delivering outstanding web service results.",
        img: "/images/review-person-images/Michael_O'Brien.jpg",
    },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ img, name, body }) => {
    return (
        <figure
            className={cn(
                "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                // light styles
                "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
                // dark styles
                "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
            )}
        >
            <div className="flex flex-row items-center gap-2">
                <img className="rounded-full" width="32" height="32" alt="" src={img} />
                <div className="flex flex-col">
                    <figcaption className="text-sm font-medium dark:text-white">
                        {name}
                    </figcaption>
                    {/* <p className="text-xs font-medium dark:text-white/40">{username}</p> */}
                </div>
            </div>
            <blockquote className="mt-2 text-sm">{body}</blockquote>
        </figure>
    );
};

export function ReviewMarquee() {
    return (
        <div className="relative flex flex-col items-center justify-center overflow-hidden">
            <Marquee pauseOnHover className="[--duration:20s]">
                {firstRow.map((review,index) => (
                    <ReviewCard key={index} {...review} />
                ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:20s]">
                {secondRow.map((review, index) => (
                    <ReviewCard key={index}  {...review} />
                ))}
            </Marquee>
            <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r"></div>
            <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l"></div>
        </div>
    );
}