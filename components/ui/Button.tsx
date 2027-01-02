import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/**
 * Alle Knöpfe der Seite.
 * orange: die eine Hauptaktion (Angebot anfragen, Anfrage senden).
 * tinte: Hauptaktion auf oranger Fläche.
 * linie / linie-hell: zweite Aktion auf hellem / dunklem Grund.
 */
export type ButtonVariant = "orange" | "tinte" | "linie" | "linie-hell";

const VARIANT: Record<ButtonVariant, string> = {
  orange: "btn btn--orange",
  tinte: "btn btn--tinte",
  linie: "btn btn--linie",
  "linie-hell": "btn btn--linie-hell",
};

type Props = {
  href: string;
  variant?: ButtonVariant;
  small?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function Button({ href, variant = "orange", small = false, className = "", children, ...rest }: Props) {
  const cls = `${VARIANT[variant]}${small ? " btn--klein" : ""} ${className}`.trim();
  if (/^(https?:|tel:|mailto:|\/go\/)/.test(href)) {
    const external = /^https?:|^\/go\//.test(href);
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
