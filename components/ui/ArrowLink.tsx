import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ArrowLink({ href, children, className = "text-link" }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={className}>{children}<ArrowRight size={18} aria-hidden="true" /></Link>;
}
