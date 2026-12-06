import localFont from 'next/font/local'
const AnonymousPro = localFont({
  src: '../../assets/AnonymousPro-Regular.ttf',
})
interface ParagraphProps {
    children: React.ReactNode;
    className?: string;
}

export default function Paragraph({ children, className }: ParagraphProps) {
    return(

        <p className={`${AnonymousPro.className} text-porcelain ${className ?? ''}`} >
            {children}
            <span className="font-bold text-rose">/</span>
        </p>
    )}