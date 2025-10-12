import React from 'react'
import { Button } from '../ui/button'
import { MoveRight } from 'lucide-react'

export default function SectionTitleButton({ title }) {
    return (
        <div>
            <Button variant="outline" size="sm">
                <MoveRight />
                {title}
            </Button>
        </div>
    )
}
