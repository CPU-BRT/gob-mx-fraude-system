"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { rememberPortalForBackNavigation } from "@/lib/gobmx-design-sync";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
};

/**
 * Enlace al sitio oficial (misma pestaña): al usar «Atrás» el usuario vuelve al portal.
 */
export function GobMxOutboundLink({ href, children, onClick, ...rest }: Props) {
  return (
    <a
      href={href}
      {...rest}
      onClick={(e) => {
        rememberPortalForBackNavigation();
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}