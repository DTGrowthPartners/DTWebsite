/**
 * Preguntas frecuentes con <details> nativo: funciona sin JavaScript, el texto
 * queda en el HTML (lo leen Google y los asistentes de IA) y `faqSchema()`
 * genera el FAQPage con exactamente las mismas preguntas visibles.
 */
export type Faq = { question: string; answer: string };

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

const FaqSection = ({ faqs, title = "Preguntas frecuentes", id = "preguntas-frecuentes" }: { faqs: Faq[]; title?: string; id?: string }) => (
  <section id={id} className="relative bg-[#07060F] py-20 md:py-28">
    <div className="mx-auto max-w-3xl px-8 md:px-16">
      <span className="text-sm font-body text-white/80">{"// FAQ"}</span>
      <h2 className="mt-4 font-heading text-4xl font-normal leading-[1] tracking-[-0.024em] text-white md:text-5xl">{title}</h2>
      <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {faqs.map((f) => (
          <details key={f.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-heading text-base font-medium text-white md:text-lg [&::-webkit-details-marker]:hidden">
              <h3 className="font-[inherit] text-[inherit]">{f.question}</h3>
              <span aria-hidden className="mt-0.5 shrink-0 text-xl leading-none text-[#26BDF0] transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 pr-8 font-body text-sm font-light leading-relaxed text-white/70 md:text-base">{f.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FaqSection;
