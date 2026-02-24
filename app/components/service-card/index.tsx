import { ServiceCardProps } from '@/app/types';
import Link from 'next/link';
import * as React from 'react';

export const ServiceCard: React.FC<ServiceCardProps> = ({ number, title, description, imageSrc, link }) => {
  return (
    <div className="flex flex-col w-6/12 max-md:ml-0 max-md:w-full">
      <div className="flex flex-col pt-10 w-full rounded-lg bg-indigo-200 bg-opacity-40 max-md:mt-7 max-md:max-w-full">
        <div className="flex flex-col px-8 max-md:px-5 max-md:max-w-full">
          <div className=" w-10 h-10 flex justify-center items-center text-xl text-white whitespace-nowrap bg-cyan-600 rounded-full">
            {number}
          </div>
          <div className="flex flex-col justify-center mt-8 max-md:max-w-full">
            <div className="flex flex-col w-full max-md:max-w-full">
              <div className="text-2xl font-medium leading-none text-blue-700 max-md:max-w-full">
                {title}
              </div>
              <div className="mt-3.5 text-sm leading-6 text-slate-600 max-md:max-w-full">
                {description}
              </div>
            </div>
            {link && (
              <Link href={link} className="self-start mt-9 text-base font-medium leading-none text-center text-blue-700">
                Read more
              </Link>
            )}
          </div>
        </div>
        <img loading="lazy" src={imageSrc} alt="" className="mt-9 w-full rounded-none aspect-[1.56] max-md:max-w-full" />
      </div>
    </div>
  );
};