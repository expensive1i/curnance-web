import { FeatureCardProps } from '@/app/types';
import * as React from 'react';

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
	return (
		<div className="flex overflow-hidden flex-col px-7 pt-12 rounded-xl bg-blue-300/20 bg-opacity-20 backdrop-blur-md border border-blue-300/20 min-w-[240px] w-[379px] max-md:px-5">
			<div className="flex flex-col justify-center tracking-tight">
				<div className="self-center text-2xl font-medium leading-none text-white">{title}</div>
				<div className="mt-4 text-sm leading-5 text-center text-stone-300">{description}</div>
			</div>
			<div className="flex relative flex-col px-2.5 pt-2.5 mt-8 mr-3 ml-3 aspect-[1.01] max-md:mx-2.5">
				<img
					loading="lazy"
					src={icon}
					alt=""
					className="object-fill w-full bg-blend-normal aspect-[0.97]"
				/>
			</div>
		</div>
	);
};
