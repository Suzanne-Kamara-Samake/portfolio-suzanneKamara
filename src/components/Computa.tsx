
import Image from 'next/image'
import computa from '../assets/Computa.png'

interface ComputaProps {
    className?: string
}

export default function Computa({
    className,
}: ComputaProps) {
    return (
        <div className={`relative aspect-[534/371] w-full ${className ?? ""}`}>
            <Image
                alt="Computa"
                className="object-contain"
                fill
                priority
                sizes="(max-width: 767px) 50vw, 37.08vw"
                src={computa}
            />
        </div>
    )
}