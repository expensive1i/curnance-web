import { TestimonialCardProps } from '@/app/types';
import * as React from 'react';

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, date, avatar }) => {
  return (
    <div className="flex flex-col w-6/12 max-md:ml-0 max-md:w-full">
      <div className="flex flex-col items-start px-11 py-11 mx-auto w-full text-lg bg-white rounded-lg border border-[#D0D5DD] border-solid shadow-sm max-md:px-5 max-md:mt-6 max-md:max-w-full">
        <div className="flex gap-2.5 text-2xl font-semibold text-blue-700 whitespace-nowrap">
          <img loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/TEMP/2770c39f58f2b8b5da30e9399490077940afb271339f05e0539ca46bfe399086?placeholderIfAbsent=true&apiKey=7fce9bca177a4e0fb200e1e94e961ac9" alt="" className="object-contain shrink-0 my-auto aspect-[0.83] w-[15px]" />
          <div className="basis-auto">Curnance</div>
        </div>
        <div className="self-stretch mt-5 text-sm max-md:text-sm leading-6 text-slate-600 max-md:max-w-full">
          {quote}
        </div>
        <div className="flex gap-7 mt-6 leading-none">
          <img loading="lazy" src={avatar} alt={`${author}'s avatar`} className="object-contain shrink-0 rounded-full aspect-square w-[60px]" />
          <div className="flex flex-col my-auto">
            <div className="font-semibold text-base text-blue-700">{author}</div>
            <div className="self-start text-base mt-2 text-slate-500">{date}</div>
          </div>
        </div>
      </div>
    </div>
  );
};