import type { PropsWithChildren } from "react";

type SectionShellProps = PropsWithChildren<{
  id?: string;
  className?: string;
}>;

export function SectionShell({ id, className = "", children }: SectionShellProps) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-6 py-12 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </section>
  );
}
