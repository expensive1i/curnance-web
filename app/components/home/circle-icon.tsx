interface CircleIconProps {
  number: string;
}

export const CircleIcon = ({ number }: CircleIconProps) => {
  return (
    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#007AFF] text-white">
      {number}
    </div>
  );
};