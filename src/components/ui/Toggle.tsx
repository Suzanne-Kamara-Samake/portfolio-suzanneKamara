import localFont from 'next/font/local'
const KronaOne = localFont({
  src: '../../assets/KronaOne-Regular.ttf',
})

interface ToggleProps {
    value: 'fr' | 'en'
    onChange: (value: 'fr' | 'en') => void
    className?: string
    appearance?: ToggleAppearance
}

export type ToggleAppearance = 'default' | 'projects' | 'contact'

const appearances: Record<ToggleAppearance, {
    container: string
    inactiveText: string
    indicator: string
}> = {
    default: {
        container: 'border-white bg-white/10',
        inactiveText: 'text-white',
        indicator: 'border-white/90 bg-white/70',
    },
    projects: {
        container: 'border-[#A793A2] bg-neutral-mimi-pink/20',
        inactiveText: 'text-[#A793A2]',
        indicator: 'border-[#A793A2] bg-[image:var(--pearl)]',
    },
    contact: {
        container: 'border-rose bg-rose/15',
        inactiveText: 'text-rose',
        indicator: 'border-rose bg-[image:var(--pearl)]',
    },
}

export default function Toggle({
    value,
    onChange,
    className = '',
    appearance = 'default',
}: ToggleProps) {
    const styles = appearances[appearance]

    return (
        <div className={`${KronaOne.className} relative flex h-20 w-[140px] items-center rounded-full border-2 font-krona-one text-2xl backdrop-blur-[6px] ${styles.container} ${className}`}>
            <button
                type="button"
                aria-pressed={value === 'fr'}
                onClick={() => onChange('fr')}
                className={`relative z-10 flex h-full w-1/2 items-center justify-center rounded-full transition-colors ${value === 'fr' ? 'text-neutral-black' : styles.inactiveText}`}
            >
                FR
            </button>
            <button
                type="button"
                aria-pressed={value === 'en'}
                onClick={() => onChange('en')}
                className={`relative z-10 flex h-full w-1/2 items-center justify-center rounded-full transition-colors ${value === 'en' ? 'text-neutral-black' : styles.inactiveText}`}
            >
                EN
            </button>
            <span
                aria-hidden="true"
                className={`absolute top-[12.5%] h-[74%] w-[42%] rounded-full border transition-all duration-200 ${styles.indicator} ${value === 'en' ? 'left-1/2' : 'left-[7.86%]'}`}
            />
        </div>
    )
}