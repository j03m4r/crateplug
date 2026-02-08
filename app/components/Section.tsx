import React from 'react'

interface SectionProps {
    title?: string;
    children?: React.ReactNode;
    color_id?: number;
    id: string;
}

export default function Section({ title, children, color_id, id }: SectionProps) {
    return (
        <div className='w-full flex flex-col' id={id}>
            <h1 className={`font-bold text-5xl py-4 pl-[5vw] ${color_id === 1 ? 'text-red-line' : color_id === 2 ? 'text-orange-line' : color_id === 3 ? 'text-yellow-line' : color_id === 4 ? 'text-blue-line' : 'text-navy-line'}`}>{title}</h1>
            <div className='w-full flex'>
                <div className='border-l-12 border-y-12 rounded-tl-full rounded-bl-full border-red-line pl-1 py-1 min-h-full'>
                    <div className='border-l-12 border-y-12 rounded-tl-full rounded-bl-full border-orange-line pl-1 py-1 h-full'>
                        <div className='border-l-12 border-y-12 rounded-tl-full rounded-bl-full border-yellow-line pl-1 py-1 h-full'>
                            <div className='border-l-12 border-y-12 rounded-tl-full rounded-bl-full border-blue-line pl-1 py-1 h-full'>
                                <div className='border-l-12 border-y-12 rounded-tl-full rounded-bl-full border-navy-line pl-1 py-1 h-full w-[3vw]'>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='border-y-12 border-red-line py-1 w-full'>
                    <div className='border-y-12 border-orange-line py-1 w-full'>
                        <div className='border-y-12 border-yellow-line py-1 w-full'>
                            <div className='border-y-12 border-blue-line py-1 w-full'>
                                <div className='border-y-12 border-navy-line py-4 w-full flex flex-col justify-start'>
                                    {children}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
