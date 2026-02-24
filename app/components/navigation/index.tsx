'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
	const [isOpen, setIsOpen] = useState(false);
	const pathname = usePathname();

	const toggleMenu = () => {
		setIsOpen(!isOpen);
	};

	const isActive = (path: string) => {
		return pathname === path;
	};

	// Prevent body scroll when mobile menu is open
	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'unset';
		}
		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [isOpen]);

	const menuItems = [
		{ href: '/', label: 'Home' },
	
		{ href: '/page/about-us', label: 'About Us' },
		
		{ href: '/page/faq', label: 'FAQ' },
		{ href: '/page/nin-registration', label: 'NIN Registration' },
		{ href: '/page/contact', label: 'Contact' },
	];

	return (
		<>
			<header className="fixed top-4 sm:top-6 lg:top-8 left-1/2 z-50 transform -translate-x-1/2 flex justify-center w-full px-4 pointer-events-none">
				<nav className="flex items-center justify-between gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10 py-3 sm:py-4 bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-slate-200/50  max-w-7xl w-full pointer-events-auto" style={{minHeight: '64px', '@media (min-width: 1024px)': {minHeight: '80px'}}}>
					{/* Logo */}
					<Link href="/" className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
						<img
							src="/images/logo.png"
							alt="Curnance Logo"
							className="h-8 sm:h-9 lg:h-10 w-auto"
							loading="lazy"
						/>
					</Link>

					{/* Desktop Menu */}
					<div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
						{menuItems.map(({ href, label }) => (
							<Link
								key={href}
								href={href}
								className={`text-sm xl:text-base font-semibold tracking-wide px-3 xl:px-4 py-2 rounded-lg transition-all duration-200
									${isActive(href)
										? 'text-blue-700 bg-blue-50 shadow-sm'
										: 'text-slate-700 hover:text-blue-600 hover:bg-blue-50'}
								`}
							>
								{label}
							</Link>
						))}
					</div>

					{/* Desktop Action Buttons */}
					<div className="hidden lg:flex items-center gap-3 xl:gap-4 flex-shrink-0">
						<Link
							href="/signin"
							className="px-4 xl:px-6 py-2 border-2 border-blue-700 text-blue-700 font-semibold rounded-lg transition-all duration-200 text-sm xl:text-base hover:bg-blue-50 hover:border-blue-800 hover:text-blue-800"
						>
							Sign In
						</Link>
						<Link
							href="https://play.google.com/store/apps/details?id=com.curnance.first&hl=en_ZA"
							target="_blank"
							className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold px-4 xl:px-6 py-2 rounded-lg transition-all duration-200 text-sm xl:text-base shadow-md hover:shadow-lg"
						>
							<svg className="w-4 h-4 xl:w-5 xl:h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
							</svg>
							Download
						</Link>
					</div>

					{/* Mobile Menu Toggle */}
					<button 
						className="lg:hidden flex items-center justify-center w-10 h-10 text-slate-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200 flex-shrink-0" 
						onClick={toggleMenu}
						aria-label="Toggle menu"
					>
						{isOpen ? (
							<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
							</svg>
						) : (
							<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
							</svg>
						)}
					</button>
				</nav>
			</header>

			{/* Mobile Menu Overlay */}
			{isOpen && (
				<div className="fixed inset-0 z-[60] lg:hidden">
					{/* Backdrop */}
					<div 
						className="absolute inset-0 bg-black/20 backdrop-blur-sm"
						onClick={toggleMenu}
					/>
					
					{/* Mobile Menu Panel */}
					<div className="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl">
						{/* Header */}
						<div className="flex items-center justify-between p-6 border-b border-slate-100">
							<Link href="/" onClick={toggleMenu} className="flex items-center space-x-3">
								<img
									src="/images/logo.png"
									alt="Curnance Logo"
									className="h-8 w-auto"
									loading="lazy"
								/>
							</Link>
							<button 
								className="flex items-center justify-center w-10 h-10 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all duration-200" 
								onClick={toggleMenu}
								aria-label="Close menu"
							>
								<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
								</svg>
							</button>
						</div>

						{/* Navigation Links */}
						<nav className="flex flex-col p-6 space-y-6">
							{menuItems.map(({ href, label }) => (
								<Link
									key={href}
									href={href}
									onClick={toggleMenu}
									className={`flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 text-left tracking-normal break-words
										${isActive(href)
											? 'text-blue-700 bg-blue-50 border-l-4 border-blue-700'
											: 'text-slate-700 hover:text-blue-600 hover:bg-slate-50'}`}
								>
									{label}
								</Link>
							))}
						</nav>

						{/* Action Buttons */}
						<div className="p-6 border-t border-slate-100 space-y-3">
							<Link
								href="/signin"
								onClick={toggleMenu}
								className="flex items-center justify-center w-full px-6 py-3 border-2 border-blue-700 text-blue-700 font-semibold rounded-xl transition-all duration-200 hover:bg-blue-50"
							>
								Sign In
							</Link>
							<Link
								href="https://play.google.com/store/apps/details?id=com.curnance.first&hl=en_ZA"
								target="_blank"
								onClick={toggleMenu}
								className="flex items-center justify-center gap-2 w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
							>
								<svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
								</svg>
								Download App
							</Link>
						</div>

						{/* Footer */}
						<div className="absolute bottom-0 left-0 right-0 p-6 text-center">
							<p className="text-xs text-slate-500">
								© 2025 Curnance. All rights reserved.
							</p>
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default Navbar;