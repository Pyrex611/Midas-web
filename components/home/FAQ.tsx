import { Plus } from "lucide-react";
import { FAQS } from "@/lib/content/faq";
import JsonLd from "@/components/ui/JsonLd";
import { faqSchema } from "@/lib/schema";

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-white" aria-labelledby="faq-heading">
      <JsonLd data={faqSchema(FAQS)} />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center space-y-2">
          <span className="eyebrow">Clear Answers</span>
          <h2 id="faq-heading" className="text-3xl sm:text-4xl font-extrabold text-midas-ink tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="divide-y divide-midas-line text-sm" data-reveal>
          {FAQS.map((item) => (
            <details key={item.q} className="py-4 group">
              <summary className="flex items-center justify-between font-bold text-midas-ink cursor-pointer list-none select-none">
                <span className="text-sm sm:text-base">{item.q}</span>
                <Plus className="w-4 h-4 text-midas-purple transition-transform duration-200 group-open:rotate-45 flex-shrink-0" aria-hidden="true" />
              </summary>
              <p className="text-midas-muted mt-2 text-xs sm:text-sm leading-relaxed pr-6">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}