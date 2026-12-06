
interface HoverLabelProps{
    label:string;
    className:string;
}

export default function HoverLabel({
        label,
        className
    }: HoverLabelProps
){
    return(
        <div className={className}>
            {label}
        </div>
    )
}