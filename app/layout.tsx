import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import '@fortawesome/fontawesome-svg-core/styles.css';

import { config } from '@fortawesome/fontawesome-svg-core';
config.autoAddCss = false;

const poppins = Poppins({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-poppins',
	weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900']
});

export const metadata: Metadata = {
	title: 'Curnance - Secure FinTech App for Financial Transactions, Virtual Cards & Wallets',
	description:
		'Explore Curnance, a FinTech app offering secure and flexible financial services includingvirtual cards, tourist wallets, and transaction solutions. Manage funds effortlessly withsupport in multiple countries. Start today and benefit from our referral rewards programs.',
	keywords:
		'Curnance, FinTech, virtual cards, global wallets, tourist wallets, secure transactions,financial app, mobile banking, digital finance, fund management, rewards program',
	icons: {
		icon: '/favicon.ico',
		shortcut: '/favicon.ico',
		apple: '/apple-icon.png'
	},
	manifest: '/manifest.json'
};

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={`${poppins.className}`}>{children}</body>
		</html>
	);
}
