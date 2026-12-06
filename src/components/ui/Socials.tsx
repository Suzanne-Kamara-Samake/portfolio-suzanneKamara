
export default function Socials({icon,label, className}:{icon?:React.ReactNode,label:string,className?:string}){
    return(
        <span className={`inline-flex items-center gap-[clamp(6px,0.7vw,10px)] whitespace-nowrap ${className ?? ""}`}>
            {icon && <span aria-hidden="true" className="flex shrink-0 items-center">{icon}</span>}
            <span>{label}</span>
        </span>
    )
}