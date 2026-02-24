import { FeatureProps } from "@/app/types";
import * as React from "react";

export const Feature: React.FC<FeatureProps> = ({
  number,
  title,
  description,
  image,
  imageAlt,
  isReversed,
}) => {
  const isBackgroundHighlighted = Number(number) === 2 || Number(number) === 4;

  const content = (
    <>
      <div className="flex flex-col justify-center min-w-[240px] w-[563px] max-md:max-w-full max-md:px-2">
        <div className="flex flex-col w-10 text-xl text-white whitespace-nowrap">
          <div className="flex p-3 items-center justify-center w-10 h-10 font-semibold text-lg bg-cyan-600 rounded-full">
            {number}
          </div>
        </div>
        <div className="flex flex-col mt-9 w-full max-md:max-w-full">
          <div className="text-2xl font-medium leading-none text-black max-md:max-w-full">
            {title}
          </div>
          <div className="mt-5 text-sm leading-6 text-slate-600 max-md:max-w-full">
            {description}
          </div>
        </div>
      </div>
    </>
  );

  const imageElement = (
    <img
      loading="lazy"
      src={image}
      alt={imageAlt}
      className="object-contain rounded-xl aspect-[1.39] min-w-[240px] w-[573px] max-md:max-w-full max-md:px-2"
    />
  );

  return (
    <div
      className={`flex justify-center flex-wrap gap-12 items-start ${
        isBackgroundHighlighted
          ? "bg-[#ecf2fd] py-24 mb-8 relative w-full max-md:rounded-none max-md:px-4"
          : "pt-12 pb-[100px] max-md:pb-[30px] max-md:px-4"
      }
  ${
    !isReversed && Number(number) === 3
      ? "pb-[100px] pt-[100px] max-md:pt-[30px] max-md:pb-[30px]"
      : ""
  }
  `}
    >
      <div className="hidden md:flex w-full items-start max-w-[1181px] gap-12">
        {isReversed ? (
          <>
            <div className="flex-1">{content}</div>
            <div className="flex-1">{imageElement}</div>
          </>
        ) : (
          <>
            <div className="flex-1">{imageElement}</div>
            <div className="flex-1">{content}</div>
          </>
        )}
      </div>

      <div className="flex md:hidden w-full flex-col gap-8">
        <div className="w-full">{imageElement}</div>
        <div className="w-full">{content}</div>
      </div>
    </div>
  );
};
