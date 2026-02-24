export interface ServiceCardProps {
	number: string;
	title: string;
	description: string;
	imageSrc?: string;
	link?: string;
}

export interface FeatureCardProps {
	icon: any;
	title: string;
	description: string;
}

export interface TestimonialCardProps {
	quote: string;
	author: string;
	date: string;
	avatar: string;
}

export interface CountryCardProps {
	icon: string;
	name: string;
}

export interface FeatureProps {
	number: string;
	title: string;
	description: string;
	image: string;
	imageAlt: string;
	isReversed?: boolean;
}

export interface WhyChooseCardProps {
	number: string;
	title: string;
	description: string;
}

export interface NavLinkProps {
	label: string;
}
