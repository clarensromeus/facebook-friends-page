export type ButtonProps = {
    children: React.ReactNode
    onClick: () => void
    className?: string
    variant?: "default" | "operator" | "action" | "equals"
}
