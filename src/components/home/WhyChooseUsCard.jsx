import Image from "next/image";
import { Card } from "../ui/card";

export default function WhyChooseUsCard({
    imageSource,
    icon,
    alt,
    cardTitle,
    cardDescription,
}) {
    return (
        <Card className="group relative border-l-2 border-border flex flex-col gap-3 min-h-full bg-gradient-to-r from-card to-transparent p-5 ">

            {/* card image container */}
            <div className="bg-light-dark  min-h-[260px] rounded-md  ">
                <div className=" mb-4 flex h-12 w-12 items-center justify-center ">
                    {/* Show icon if exists, otherwise image */}
                    <div
                        className="text-[#95E200]"
                        size={100}>
                        {icon}
                    </div>
                </div>
                <p className="text-2xl font-semibold ">
                    {cardTitle}
                </p>
                <p className="mt-2 text-base text-muted-foreground">{cardDescription}</p>
            </div>

        </Card>
    );
}