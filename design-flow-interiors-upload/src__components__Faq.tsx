import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";

/** Native <details> accordion: works without JavaScript and with the keyboard. */
export function Faq() {
  return (
    <div className="border-b border-sand">
      {faqs.map((f) => (
        <details key={f.q} className="group border-t border-sand">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus size={22} aria-hidden="true" className="shrink-0 text-brass-deep transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pb-7 text-walnut">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
