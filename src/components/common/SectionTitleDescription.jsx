

export default function SectionTitleDescription({ title, colorTitle, des }) {
    return (
        <div className='max-w-4xl mx-auto flex flex-col justify-center items-center mb-12 space-y-1'>
            <h1 className='text-5xl  text-center'>
                {title} <span className='text-light-green'>{colorTitle}</span>
            </h1>
            <p className='text-xl text-center text-muted-foreground'>{des}</p>
        </div>
    )
}
