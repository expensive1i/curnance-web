import { ServiceCardProps } from '@/app/types';
import * as React from 'react';

export const ServiceCard: React.FC<ServiceCardProps> = ({ number, title, description }) => {
	return (
		<div className="flex flex-col grow shrink min-w-[240px] w-[303px] bg-[#f7fafe]">
			<div className="flex flex-col items-start px-8 pt-11 pb-24 rounded-lg border text-white border-gray-300 border-solid bg-blue-100 bg-opacity-0 max-md:px-5">
				<div className="flex p-3 items-center justify-center w-10 h-10 font-semibold text-lg bg-blue-700 rounded-full">
					{number}
				</div>
				<div className="mt-8 text-lg font-medium tracking-normal leading-loose text-black">
					{title}
				</div>
				<div className="mt-2.5 text-sm tracking-normal leading-6 text-slate-600">{description}</div>
			</div>
		</div>
	);
};
