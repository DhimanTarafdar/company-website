import Image from "next/image";
import { Card } from "../ui/card";

export default function ServicesCard({imageSource, alt, serviceName}) {
    return (
        <Card>
            {/* service image container */}
            <div className="flex flex-col justify-center items-center space-y-2">
                <Image
                    width={40}
                    height={40}
                    src={imageSource}
                    alt={alt}
                >

                </Image>
                <h1 className="text-base text-muted-foreground">{serviceName}</h1>
            </div>
        </Card>
    )
}
