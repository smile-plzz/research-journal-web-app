import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="max-w-lg py-16 space-y-6">
      <div className="space-y-2">
        <p className="text-[13px] leading-5 font-mono text-ink-secondary">404</p>
        <h1 className="font-serif text-[28px] leading-[36px] sm:text-[32px] sm:leading-[40px] font-semibold text-ink tracking-[-0.015em]">
          Page not found
        </h1>
        <p className="text-[15px] leading-6 text-ink-secondary">
          That publication or project page does not exist or may have moved.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Link href="/research" className={buttonClasses({ variant: "primary" })}>
          Go to Research
        </Link>
        <Link href="/projects" className={buttonClasses({ variant: "secondary" })}>
          Browse Projects
        </Link>
        <Link href="/" className={buttonClasses({ variant: "ghost" })}>
          Home
        </Link>
      </div>
    </div>
  );
}
