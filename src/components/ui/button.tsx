import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        destructive: "bg-destructive text-destructive-foreground hover:bg-secondary",
        outline: "border border-border bg-card text-foreground hover:bg-secondary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-card",
        ghost: "text-muted-foreground hover:bg-card hover:text-foreground",
        link: "text-muted-foreground underline-offset-4 hover:text-foreground hover:underline",
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        quiet: "border border-border bg-card text-foreground hover:border-[var(--hairline-strong)] hover:bg-secondary",
      },
      size: {
        default: "h-9 px-3.5 py-2",
        sm: "h-9 px-3.5 py-2 text-sm",
        lg: "h-10 px-3.5 py-2",
        icon: "h-9 w-9",
        xl: "h-10 px-3.5 py-2 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const hasValidChild =
      children !== undefined &&
      children !== null &&
      React.Children.count(children) === 1 &&
      React.isValidElement(children);

    if (!asChild || !hasValidChild) {
      return (
        <button
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </button>
      );
    }

    const Comp = Slot;
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props}>
        {children}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
