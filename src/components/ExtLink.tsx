import type { AnchorHTMLAttributes } from "react";

type ExtLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
  href: string;
};

export function ExtLink({ href, children, ...rest }: ExtLinkProps) {
  const isHttp = href.startsWith("http");
  return (
    <a
      href={href}
      {...(isHttp ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
