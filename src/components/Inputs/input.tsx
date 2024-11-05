import type { InputProps } from "./type";

export function Input({ label, placeholder, id, type }: InputProps) {
  return (
    <div className='flex flex-col w-full gap-2'>
      <label className='text-xs md:text-base font-medium' htmlFor={id}>
        {label}
      </label>
      <input
        className='border md:border-2 border-[#E5E7EB] bg-transparent px-4 py-3 rounded-full outline-none text-xs md:text-base'
        type={type}
        placeholder={placeholder}
      />
    </div>
  );
}
