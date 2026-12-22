import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useWinlyRouter, type RoutePath } from "@/components/router";

interface BlogLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const isRoute = (href: string): href is RoutePath =>
  href === "/" || href.startsWith("/blog/");

/** Real, crawlable anchor that navigates in-app for internal pages. */
export function BlogLink({ href, onClick, children, ...props }: BlogLinkProps) {
  const { navigate } = useWinlyRouter();
  const external = /^https?:/.test(href);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !isRoute(href)) return;
    e.preventDefault();
    navigate(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
