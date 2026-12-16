"use client";

import Link from "next/link";
import { type MouseEvent, type PointerEvent, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "ghost-light" | "dark";

type Props = {
  children: string;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: IconName | null;
  magnetic?: boolean;
  className?: string;
  disabled?: boolean;
  external?: boolean;
  "aria-label"?: string;
};

/**
 * Flex-hover button: a fill blooms from the point where the pointer enters, the label
 * rolls up to a duplicate, the icon slides through. Optional magnetic pull.
 * Booking links keep the same hover animation without magnetic pull.
 */
export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  icon = "arrowRight",
  magnetic = false,
  className,
  disabled,
  external,
  ...aria
}: Props) {
  const isBookingLink = href?.split(/[?#]/)[0].replace(/\/$/, "") === "/connect-with-us/talk-to-experts";
  const isMagnetic = magnetic && !isBookingLink;
  const setOrigin = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--fx", `${e.clientX - r.left}px`);
    el.style.setProperty("--fy", `${e.clientY - r.top}px`);
  };
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!isMagnetic || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.28;
    const y = (e.clientY - r.top - r.height / 2) * 0.38;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    setOrigin(e);
    if (isMagnetic) e.currentTarget.style.transform = "";
  };

  const inner: ReactNode = (
    <>
      <span className="btn__fill" aria-hidden="true" />
      <span className="btn__label" data-text={children}>
        <span>{children}</span>
      </span>
      {icon && (
        <span className="btn__icon" aria-hidden="true">
          <Icon name={icon} size={18} />
          <Icon name={icon} size={18} />
        </span>
      )}
    </>
  );

  const cls = cn("btn", `btn--${variant}`, `btn--${size}`, isMagnetic && "btn--magnetic", className);
  const handlers = { onPointerEnter: setOrigin, onPointerMove: onMove, onPointerLeave: onLeave };

  if (href) {
    if (external || href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={cls}
          onClick={onClick}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...handlers}
          {...aria}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cls}
        onClick={onClick}
        {...handlers}
        {...aria}
      >
        {inner}
      </Link>
    );
  }
  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      disabled={disabled}
      {...handlers}
      {...aria}
    >
      {inner}
    </button>
  );
}

/** Text link with an underline that draws in and an arrow that nudges. */
export function ArrowLink({
  href,
  children,
  className,
  light,
  external,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  light?: boolean;
  external?: boolean;
}) {
  const isExt = external || href.startsWith("http");
  const cls = cn("arrow-link", light && "arrow-link--light", className);
  const content = (
    <>
      <span className="arrow-link__text">{children}</span>
      <span className="arrow-link__icon" aria-hidden="true">
        <Icon name={isExt ? "arrowUpRight" : "arrowRight"} size={16} />
      </span>
    </>
  );
  return isExt ? (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
