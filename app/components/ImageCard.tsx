import { Analysis } from '@/types'
import Link from 'next/link'
import React from 'react'
import ScoreCircle from './ScoreCircle'

const ImageCard = ({ data: { id, imageName, feedback , imagePath , imageresult } }: { data: Analysis }) => {
    return (


        <Link href={`/result/${id}`} className='resume-card animate-in fade-in duration-1000'>

            <div className='resume-card-header'>

                <div className="flex flex-col gap-2">
                    <h2 className="!text-black font-bold break-words">{imageName}</h2>
                   <h3 className="text-lg break-words text-gray-500">{imageresult}</h3>
                </div>

                <div className="flex-shrink-0">
                    <ScoreCircle score={feedback.overallScore} />
                </div>
            </div>

            <div className="gradient-border animate-in fade-in duration-1000">
                <div className="w-full h-full">
                    <img
                        src={imagePath}
                        alt="resume"
                        className="w-full h-[350px] max-sm:h-[200px] object-contain scale-99 object-top"
                    />
                </div>
            </div>
        </Link>

    )
}

export default ImageCard