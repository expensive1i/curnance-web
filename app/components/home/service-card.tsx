import Image from 'next/image';
import { CircleIcon } from './circle-icon';

interface ServiceCardProps {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const ServiceCard = ({
  number,
  title,
  description,
  imageSrc,
  imageAlt,
}: ServiceCardProps) => {
  return (
    <div className="flex flex-col p-4 bg-[#F0F8FF] w-[576px] rounded-lg space-y-4">
      <div className="flex flex-col items-start gap-3">
        <CircleIcon number={number} />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>

      <p className="text-gray-600">{description}</p>

      <button className="text-[#007AFF] text-left hover:underline">
        Read more
      </button>

      <div className="relative w-[567px] h-[370px] aspect-square">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={567}
          height={370}
          // fill
          className="object-cover rounded-lg"
        />
      </div>
    </div>
  );
};