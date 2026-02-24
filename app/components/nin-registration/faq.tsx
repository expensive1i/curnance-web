'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: "What is a NIN?",
    answer:
      "A National Identity Number (NIN) is a unique 11-digit number assigned to every Nigerian citizen and legal resident. It serves as a universal identity for all transactions and interactions with government agencies.",
  },
  {
    question: "How long does the registration process take?",
    answer:
      "The complete registration process typically takes 24-48 hours from the time of application submission to receiving your NIN. This includes document verification and biometric capture.",
  },
  {
    question: "What documents do I need for registration?",
    answer:
      "You'll need a birth certificate, passport photograph, proof of address, and any other supporting documents that may be required based on your specific circumstances.",
  },
  {
    question: "Is there an age requirement for NIN registration?",
    answer:
      "Yes, you must be 16 years or older to register for a NIN. For minors, registration is done through their parents or legal guardians.",
  },
  {
    question: "How much does NIN registration cost?",
    answer:
      "Our NIN registration service fee is ₦1,000 (one-time payment). This covers the entire registration process including document verification and processing.",
  },
  {
    question: "Can I track my registration status?",
    answer:
      "Yes, you can track your registration status in real-time through your account dashboard. You'll receive updates via SMS and email throughout the process.",
  },
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about NIN registration process
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Image */}
          <div className="lg:sticky lg:top-8">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-100/50 to-blue-200/30 rounded-3xl blur-2xl"></div>
              <img
                src="/images/nin/nin-Article.jpg"
                alt="NIN Registration FAQ"
                className="relative w-full h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-lg"
              />
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-xl border border-gray-100 overflow-hidden"
              >
                <button
                  className="w-full px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                  onClick={() => handleToggle(idx)}
                  aria-expanded={openIndex === idx}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </span>
                    <div className="flex-shrink-0">
                      <svg
                        className={`w-5 h-5 text-gray-500 transform transition-transform duration-200 ${
                          openIndex === idx ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === idx 
                      ? 'max-h-96 opacity-100' 
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5">
                    <div className="pt-2 border-t border-gray-100">
                      <p className="text-gray-600 leading-relaxed mt-3">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Still have questions?</p>
          <button className="bg-blue-900 hover:bg-blue-800 text-white font-semibold px-8 py-3 rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;