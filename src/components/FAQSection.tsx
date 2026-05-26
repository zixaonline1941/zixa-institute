const faqs = [
  {
    question: "Which is the best accounting institute in Chomu Jaipur?",
    answer:
      "ZIXA Accounting Institute offers practical Tally Prime, GST, Taxation, Advanced Excel, Payroll, and Digital Marketing courses for students and job seekers in Chomu Jaipur.",
  },
  {
    question: "Do you provide Tally Prime with GST training?",
    answer:
      "Yes. The Tally Prime 7.0 course includes company creation, accounting entries, GST billing, inventory, returns, payroll, and practical reporting.",
  },
  {
    question: "Is the GST course practical?",
    answer:
      "Yes. Students learn GST registration concepts, return filing workflows, tax compliance, ITR basics, TDS concepts, and live case studies.",
  },
  {
    question: "Where is ZIXA Accounting Institute located?",
    answer:
      "ZIXA is located near Orchid Mall ke Samne Wali Gali, Tara Colony, Khadi Bagh, Chomu, Jaipur, Rajasthan - 303702.",
  },
  {
    question: "How can I book free counseling?",
    answer:
      "You can call 8440841941 or 7239919767, send a WhatsApp message, or submit the admission inquiry form on this website.",
  },
];

export default function FAQSection() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">FAQ</span>
          <h2 className="section-title mt-4">Common Questions</h2>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg border border-outline bg-surface p-5"
            >
              <summary className="cursor-pointer list-none text-base font-black text-primary">
                <span className="inline-flex w-full items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-gold transition-transform group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-on-surface-variant">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
