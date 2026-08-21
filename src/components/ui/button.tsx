import React from "react";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    variant?: "primary" | "secondary" | "tertiary";
};

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
    const variantStyles = {
        primary: "bg-[#151827] text-white hover:bg-[#426bdb]",
        secondary: "border border-[#dfe1e8] bg-white text-[#151827]",
        tertiary: "bg-transparent px-0 text-[#426bdb]",
    };

    return (
        <button
            className={cn(
                "inline-flex cursor-pointer items-center gap-3.5 rounded-full border-0 px-5 py-[13px] text-[.78rem] font-semibold transition-transform duration-200 hover:-translate-y-0.5",
                variantStyles[variant],
                className,
            )}
            {...props}
        >
            {children}
        </button>
    );
}