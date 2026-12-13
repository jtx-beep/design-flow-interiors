const words = ["Living rooms", "Kitchens", "Bedrooms", "Lighting", "Whole homes", "Space planning", "Styling"];

/** A slow band of the rooms we design. Decorative, so hidden from screen readers. Pauses on hover. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-sand py-5 sm:py-7">
      <div className="marquee-track flex w-max">
        {[0, 1].map((n) => (
          <ul key={n} className="flex shrink-0 items-center">
            {words.map((w) => (
              <li key={w} className="display flex items-center whitespace-nowrap text-[2.4rem] italic text-espresso sm:text-6xl">
                <span className="px-6 sm:px-10">{w}</span>
                <svg viewBox="0 0 20 20" className="h-4 w-4 text-brass sm:h-5 sm:w-5"><path d="M10 0l2.5 7.5L20 10l-7.5 2.5L10 20l-2.5-7.5L0 10l7.5-2.5Z" fill="currentColor" /></svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
