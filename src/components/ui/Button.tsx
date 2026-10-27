import Link from "next/link";
import { ArrowRight } from "./icons";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link href={href} className={`btn ${variant === "ghost" ? "btn-ghost" : ""} ${className}`}>
      <span>{children}</span>
      <span className="btn-arrow">
        <ArrowRight size={14} />
      </span>
    </Link>
  );
}
