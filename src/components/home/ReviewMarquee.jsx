import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";

const reviews = [
     {
        name: "Wasif Kabir",
        body: "Exceptional service that truly transformed our business.",
        img: "/images/review-person-images/Wasif_Kabir.jpg",
    },
    {
        name: "Deloyar Hossain",
        body: "Innovative approach that exceeded our expectations.",
        img: "/images/review-person-images/Deloyar_Hossain.jpg",
    },
    {
        name: "MD. Rahul islam",
        body: "Professional team with outstanding technical expertise.",
        img: "/images/review-person-images/MD_Rahul_islam.jpg",
    },
    {
        name: "kawser zakir",
        body: "Delivered a world-class website within our timeline.",
        img: "/images/review-person-images/kawser_zakir.jpg",
    },
    {
        name: "Mostafizur Rahman Jewel",
        body: "Reliable partner for all our digital transformation needs.",
        img: "/images/review-person-images/Mostafizur_Rahman_Jewel.jpg",
    },
    {
        name: "Md. Samiul Huda",
        body: "High-quality work with excellent customer communication.",
        img: "/images/review-person-images/Md_Samiul_Huda.jpg",
    },
    {
        name: "Amrita Tarafdar",
        body: "Their modern approach elevated our online presence significantly.",
        img: "/images/review-person-images/Amrita_Tarafdar.jpg",
    },
    {
        name: "Saleh Md Ahir Alam",
        body: "Consistently delivering results that drive real business growth.",
        img: "/images/review-person-images/Saleh_Md_Ahir_Alam.jpg",
    },
    {
        name: "Amijeet Ghosh",
        body: "Outstanding design quality and seamless project execution.",
        img: "/images/review-person-images/Amijeet_Ghosh.jpg",
    },
    {
        name: "Shahriar Alom Shakil",
        body: "Trusted experts who understand client needs perfectly.",
        img: "/images/review-person-images/Shahriar_Alom_Shakil.jpg",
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