import React from 'react'
import { Card } from '../ui/card'
import { AnimatedShinyText } from '../ui/animated-shiny-text'
import Link from 'next/link'
import { Button } from '../ui/button'

export default function BeginYourJourneySection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-14 px-4 xl:px-0">
            <Card className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 px-4 xl:px-6 py-8">
                {/* title section */}
                <div className="text-center md:text-left">
                    <AnimatedShinyText className="text-3xl">
                        Begin Your Journey
                    </AnimatedShinyText>
                </div>

                {/* middle section */}
                <div className="text-muted-foreground text-center text-lg">
                    Excited to collaborate? Let's set up a time to discuss your project. Coffee's on me!
                </div>

                {/* lets talk button */}
                <div className="flex justify-center md:justify-end">
                    <Link
                        href="https://wa.me/8801646198633"
                        target="_blank"
                        className='cursor-pointer'
                    >
                        <Button className="bg-light-green hover:bg-light-green-hover text-lg cursor-pointer">
                            Whatsapp us
                        </Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
}
