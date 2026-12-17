import { site } from "@/lib/site";

const sizes = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm sm:text-base",
};

/** The one call to action used across the site. */
const BookButton = ({ size = "md", className = "" }: { size?: keyof typeof sizes; className?: string }) => (
  <a
    href={site.calendlyUrl}
    target="_blank"
    rel="noopener noreferrer"
    className={`items-center justify-center gap-2 rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${sizes[size]} ${className || "inline-flex"}`}
  >
    {site.bookingLabel} <span aria-hidden="true">→</span>
  </a>
);

export default BookButton;
