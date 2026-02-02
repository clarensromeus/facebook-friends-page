import type { ButtonProps } from "../types/calc"
import { useRef } from "react"


const CalcButton = ({ children, onClick, className = "", variant = "default" }: ButtonProps) => {
    const buttonRef = useRef<HTMLButtonElement>(null)

    const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
        const button = event.currentTarget
        const ripple = document.createElement("span")
        const rect = button.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height)
        const x = event.clientX - rect.left - size / 2
        const y = event.clientY - rect.top - size / 2

        ripple.style.width = ripple.style.height = `${size}px`
        ripple.style.left = `${x}px`
        ripple.style.top = `${y}px`
        ripple.classList.add("ripple")

        button.appendChild(ripple)
        setTimeout(() => ripple.remove(), 600)
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        createRipple(e)
        onClick()
    }

    const variantStyles = {
        default: "bg-white/10 hover:bg-white/20",
        operator: "bg-gradient-to-br from-purple-500/30 to-indigo-500/30 hover:from-purple-500/40 hover:to-indigo-500/40",
        action: "bg-gradient-to-br from-rose-500/30 to-pink-500/30 hover:from-rose-500/40 hover:to-pink-500/40",
        equals: "bg-gradient-to-br from-emerald-500/30 to-teal-500/30 hover:from-emerald-500/40 hover:to-teal-500/40"
    }

    return (
        <button
            ref={buttonRef}
            onClick={handleClick}
            className={`relative overflow-hidden h-16 rounded-2xl text-xl font-semibold backdrop-blur-xl 
      border border-white/20 shadow-lg transition-all duration-200 active:scale-95 hover:shadow-xl
      hover:border-white/30 ${variantStyles[variant]} ${className}`}
        >
            <span className="relative z-10 text-white drop-shadow-lg">{children}</span>
        </button>
    )
}

export default CalcButton