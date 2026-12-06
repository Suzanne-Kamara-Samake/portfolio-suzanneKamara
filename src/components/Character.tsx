
import Image from 'next/image'
import girlyPop from '../assets/GirlyPop.svg'

interface CharacterProps {
    className?: string
}

export default function Character({ className }: CharacterProps) {
    return (
        <div className={`relative aspect-[510/429] w-full ${className ?? ""}`}>
            <Image
                alt="GirlyPop"
                className="object-contain"
                fill
                priority
                sizes="(max-width: 767px) 50vw, 35.42vw"
                src={girlyPop}
            />
        </div>
    );
}