import React from 'react'
import { ContactLeftCard } from '../cards/ContactLeftCard'
import { ContactRightCard } from '../cards/ContactRightCard'


export default function ContactUs() {
    return (

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center justify-center w-full max-w-7xl mx-auto p-4 md:p-8">

            <div className="w-full lg:w-1/2">

                <ContactLeftCard />
            </div>

            <div className="w-full lg:w-1/2">
                <ContactRightCard />
            </div>
        </div>
    )
}