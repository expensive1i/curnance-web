'use client';
import Navbar from '@/app/components/navigation';
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';
import Footer from '@/app/components/footer';

interface FAQItem {
	question: string;
	answer: string;
}

const faqData: FAQItem[] = [
	{
		question: 'What is Curnance?',
		answer:
			'Curnance is a fintech platform designed to provide seamless financial services, including digital banking, investments, and personal finance management.'
	},
	{
		question: 'Who can use Curnance?',
		answer:
			'Curnance is available for individuals and businesses looking for efficient, user-friendly financial solutions.'
	},
	{
		question: 'How do I sign up for Curnance?',
		answer:
			"You can sign up by visiting our website and clicking on the 'Sign Up' button. Follow the instructions to create an account."
	},
	{
		question: 'What banking services does Curnance offer?',
		answer:
			'Curnance offers a range of services including checking and savings accounts, online payments, money transfers, and more.'
	},
	{
		question: 'How do I deposit money into my Curnance account?',
		answer:
			'You can deposit money via bank transfer, direct deposit, or by linking another financial account to Curnance.'
	},
	{
		question: 'Is my personal information secure with Curnance?',
		answer:
			'Yes, we use advanced encryption and security measures to ensure your personal information is protected.'
	},
	{
		question: 'What should I do if I suspect fraudulent activity on my account?',
		answer:
			'Immediately contact our support team through the app or website. We will assist you in securing your account and investigating the issue.'
	},
	{
		question: 'Is Curnance available on mobile devices?',
		answer:
			'Yes, Curnance is available as a mobile app for both iOS and Android devices. You can download it from the App Store or Google Play.'
	}
];

export default function FAQ() {
	const [openIndex, setOpenIndex] = useState<number | null>(null);

	const toggleAccordion = (index: number) => {
		setOpenIndex(openIndex === index ? null : index);
	};

	return (
		<div>
			<Navbar />
			<header className="flex relative flex-col items-center w-full max-md:max-w-full">
				<img
					loading="lazy"
					src="https://cdn.builder.io/api/v1/image/assets/TEMP/6f4b934b48db158782ea84ba4922c9bee5896e0ea9ca33b1256791570a82a93e?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9"
					alt="Hero background"
					className="object-cover absolute inset-0 size-full"
				/>
				<section className="relative text-white py-32 text-center mt-20">
					<h1 className="text-3xl font-semibold">Frequently Asked Questions</h1>
				</section>
			</header>
			<div className="text-gray-800 container mx-auto max-md:px-8 max-w-[1181px] pb-20">
				<h2 className="text-3xl font-medium text-left mb-6 pt-16">General FAQ&apos;s</h2>
				<p className="text-lg font-normal mb-10">
					Everything you need to know about Curnance and how it works. Didn't find the answer you
					were looking for? <a href="#">Contact us</a>
				</p>

				<div className="space-y-4">
					{faqData.map((item, index) => (
						<div key={index} className="rounded-xl bg-gray-50 transition-colors duration-200">
							<button
								className="flex justify-between items-center w-full p-6 text-left text-lg font-medium text-[#044BD9] hover:bg-gray-100 rounded-xl transition-colors duration-200"
								onClick={() => toggleAccordion(index)}
							>
								{item.question}
								<span
									className={`w-8 h-8 flex items-center justify-center rounded-full transition-transform duration-300 text-blue-600 bg-white border border-blue-100 ${openIndex === index ? 'rotate-45' : ''}`}
								>
									<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m7-7H5" />
									</svg>
								</span>
							</button>
							<div
								className={`overflow-hidden transition-all duration-300 text-gray-600 px-6 ${openIndex === index ? 'max-h-40 py-4' : 'max-h-0 py-0'}`}
							>
								{item.answer}
							</div>
						</div>
					))}
				</div>
			</div>
			<Footer />
		</div>
	);
}
