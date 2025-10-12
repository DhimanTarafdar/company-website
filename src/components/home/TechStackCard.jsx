
import Image from "next/image";
import { Card, CardDescription, CardTitle } from "../ui/card";

export default function TechStackCard({ tech }) {
    return (
        <div>
            <Card className="group relative border-l-2 border-border flex flex-col gap-3 min-h-full bg-gradient-to-r from-card to-transparent p-5 ">
                {/* Top section: logo + arrow */}
                <div className="flex justify-between ">
                    {/* logo container */}
                    <div className="p-2 bg-muted rounded-md shadow flex justify-center items-center">
                        <Image
                            src={tech.image}
                            alt={tech.alt}
                            width={40}
                            height={40}
                            className=""
                        >
                        </Image>
                    </div>

                    {/* arrow container */}
                    <div className="cursor-pointer transform transition-all duration-150 ease-linear group-hover:-translate-y-1 group-hover:rotate-[50deg]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-arrow-up-right w-8 h-8 p-2 rounded-full flex items-center justify-center bg-muted"
                            aria-hidden="true"
                        >
                            <path d="M7 7h10v10"></path>
                            <path d="M7 17L17 7"></path>
                        </svg>
                    </div>
                </div>
                <CardTitle className="text-2xl font-semibold">{tech.title}</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">{tech.des}</CardDescription>
            </Card>

        </div>
    );
}
