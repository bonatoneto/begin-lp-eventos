import type { InputProps } from "./type";

export const CheckBoxInput = ({ id, label }: InputProps) => {
  return (
    <div className='flex items-center gap-2'>
      <label className='text-base' htmlFor={id}>
        {label}
      </label>
      <input
        className='bg-transparent rounded-full border-2 appearance-none w-5 h-5 checked:bg-red-light checked:border-none cursor-pointer whitespace-nowrap'
        type='checkbox'
      />
    </div>
  );
};
