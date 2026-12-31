import BookButton from "@/components/ui/BookButton";
import { site } from "@/lib/site";
import ContactDetail from "./ContactDetail";

const headingFont =
  "[font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)]";

const iconProps = {
  className: "h-5 w-5",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ContactInfo = () => {
  return (
    <div className="flex flex-col gap-5 max-md:text-center">
      {/* Book a call */}
      <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-gray-950/80 p-6 sm:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-600/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-blue-300">Fastest way to start</p>
          <h2 className={`${headingFont} mb-3 text-xl font-bold leading-snug text-white sm:text-2xl`}>
            Talk it through on a call
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-gray-400 sm:text-base">
            A free 30-minute review of how leads, quotes and jobs move through your business, and where
            automation would help most.
          </p>
          <BookButton className="flex w-full" />
        </div>
      </div>

      {/* Details */}
      <div className="rounded-3xl border border-white/10 bg-gray-950/70 p-6 sm:p-8">
        <h2 className={`${headingFont} mb-6 text-xl font-bold text-white sm:text-2xl`}>Get in touch</h2>
        <ul className="space-y-5">
          <li className="flex items-start gap-4 max-md:flex-col max-md:items-center max-md:gap-2">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
              <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">Email</p>
              <a
                href={`mailto:${site.email}`}
                className="break-all text-sm text-gray-400 transition hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:text-base"
              >
                {site.email}
              </a>
            </div>
          </li>
          <li className="flex items-start gap-4 max-md:flex-col max-md:items-center max-md:gap-2">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
              <svg {...iconProps}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 3" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-white">Calls</p>
              <p className="text-sm text-gray-400 sm:text-base">By appointment</p>
            </div>
          </li>
        </ul>

        <ContactDetail />
      </div>
    </div>
  );
};

export default ContactInfo;
