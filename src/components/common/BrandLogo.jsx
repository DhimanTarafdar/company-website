import React from 'react'
import { AnimatedShinyText } from '../ui/animated-shiny-text'
import Link from 'next/link'


export default function BrandLogo() {
    return (
        <div>
            {/* justify-center */}
            <AnimatedShinyText className="transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400 text-2xl font-bold flex  items-center gap-2">
                <Link href="/" className='text-light-green text-muted-foreground'>Dev <span className='text-light-green'>বাংলাদেশ</span></Link>
            </AnimatedShinyText>
        </div>
    )
}
