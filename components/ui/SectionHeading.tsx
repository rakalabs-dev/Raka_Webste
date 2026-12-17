import type { ReactNode } from "react";

/** Small label shown above headings. */
export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">
    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
    {children}
  </p>
);

type Props = { id: string; eyebrow: string; title: ReactNode; children?: ReactNode };

/** Centred eyebrow, heading and intro used at the top of a section. */
const SectionHeading = ({ id, eyebrow, title, children }: Props) => (
  <div className="mx-auto mb-12 max-w-2xl text-center">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 id={id} className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl 2xl:text-5xl">
      {title}
    </h2>
    {children && <p className="text-base leading-relaxed text-gray-400 sm:text-lg 2xl:text-xl">{children}</p>}
  </div>
);

export default SectionHeading;
