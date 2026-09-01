import React from "react";
import { ErrorMessage } from "@hookform/error-message";
import {
    Control,
    FieldValues,
    Path,
    useController,
    UseControllerProps,
} from "react-hook-form";
import { cn } from "@/lib/utils";

interface InputProps<T extends FieldValues>
    extends
        UseControllerProps<T>,
        Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "defaultValue"> {
    label?: string;
    type?: string;
    asterisk?: boolean;
    icon?: any;
    className?: string;
    control: Control<T>;
    iconPosition?: "left" | "right";
    showErrorBorder?: boolean;
    name: Path<T>;
}

const errorStyle = `ring-1 ring-destructive border-none focus:ring-1 focus:ring-destructive`;

export default function TextField<T extends FieldValues>(props: InputProps<T>) {
    const {
        field: { onChange, onBlur, value },
        fieldState: { isTouched },
        formState: { errors },
    } = useController(props);

    const {
        type = "text",
        name,
        label = "",
        asterisk = false,
        icon = "",
        className = "",
        iconPosition = "left",
        showErrorBorder = true,
        ...others
    } = props;

    const baseClass = cn(
        "text-pmd w-full border p-2 transition-all",
        "placeholder:text-muted-foreground placeholder:text-sm placeholder:font-light",
        "focus:ring-primary focus:border-primary focus-visible:ring-primary focus:ring-1 focus-visible:ring-1 focus-visible:outline-none",
        icon && iconPosition === "left" && "pl-10",
        icon && iconPosition === "right" && "pr-9",
        showErrorBorder && isTouched && !!errors[name]?.message && errorStyle,
        showErrorBorder && !!errors[name]?.message && errorStyle,
        className
    );

    return (
        <div className="w-full space-y-1">
            {label && (
                <label
                    htmlFor={name}
                    className="input-label flex items-center text-sm font-medium"
                >
                    {label}
                    {asterisk && <span className="text-destructive mr-1">*</span>}
                </label>
            )}
            <div className="relative">
                {icon && (
                    <div
                        className={cn(
                            "text-muted-foreground pointer-events-none absolute inset-y-0 flex items-center px-3",
                            iconPosition === "left" ? "left-0" : "right-0"
                        )}
                    >
                        {icon}
                    </div>
                )}
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    className={baseClass}
                    {...others}
                />
            </div>
            <ErrorMessage
                errors={errors}
                name={name as any}
                render={({ message }) => (
                    <p className="text-danger animate-in fade-in slide-in-from-top-1 text-xs font-medium">
                        {message}
                    </p>
                )}
            />
        </div>
    );
}
