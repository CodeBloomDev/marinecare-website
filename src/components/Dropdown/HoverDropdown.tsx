"use client";

import { useEffect, useRef, type ReactNode } from "react";

const closeDelay = 350;

export function HoverDropdown({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function cancelClose() {
    if (timer.current) clearTimeout(timer.current);
  }

  function open() {
    cancelClose();
    const details =
      ref.current?.querySelector<HTMLDetailsElement>("details.aboutMenu");
    const popover = ref.current?.querySelector<HTMLElement>("[popover]");
    if (details) details.open = true;
    if (popover && !popover.matches(":popover-open")) popover.showPopover();
  }

  function close() {
    cancelClose();
    timer.current = setTimeout(() => {
      const container = ref.current;
      if (!container || container.contains(document.activeElement)) return;
      const details =
        container.querySelector<HTMLDetailsElement>("details.aboutMenu");
      const popover = container.querySelector<HTMLElement>("[popover]");
      if (details) details.open = false;
      if (popover?.matches(":popover-open")) popover.hidePopover();
    }, closeDelay);
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseEnter={open}
      onMouseLeave={close}
    >
      {children}
    </div>
  );
}
