import type { ComponentProps, ReactNode } from "react";

type DropdownPanelProps = ComponentProps<"div"> & {
  children: ReactNode;
};

export function DropdownPanel({
  children,
  className = "",
  ...props
}: DropdownPanelProps) {
  return (
    <div className={`dropdownPanel ${className}`} {...props}>
      {children}
    </div>
  );
}
