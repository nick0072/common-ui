import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> & {
  asChild?: boolean;
  density?: "sm" | "md" | "lg";
};

const densityToClass: Record<NonNullable<InputProps["density"]>, string> = {
  sm: "ui-h-8 ui-text-sm ui-px-2",
  md: "ui-h-10 ui-text-sm ui-px-3",
  lg: "ui-h-12 ui-text-base ui-px-4"
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, asChild, density = "md", disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : "input";
    return (
      <Comp
        ref={ref as any}
        disabled={disabled}
        className={cn(
          "ui-input-base ui-input-padding ui-input-focus",
          disabled && "ui-input-disabled",
          densityToClass[density],
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
