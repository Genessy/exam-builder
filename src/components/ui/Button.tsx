interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    type?: 'button' | 'submit';
}

export const Button = ({
    children,
    onClick,
    variant = 'primary',
    type = 'button'
}: ButtonProps) => {
    const baseStyles = "flex items-center justify-center gap-2 text-white p-3";

    let variantStyles = ""
    if (variant === 'primary') variantStyles = " bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all hover:scale-105"
    else if (variant === 'secondary') variantStyles = "bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all hover:scale-105 shadow-lg shadow-emerald-900/40"
    else if (variant === 'danger') variantStyles = "bg-red-600 hover:bg-red-500 rounded-xl transition-all hover:scale-105 shadow-lg shadow-red-900/40"

    return (
        <button
            className={`${baseStyles} ${variantStyles}`}
            onClick={onClick}
            type={type}
        >
            {children}
        </button>
    )
}