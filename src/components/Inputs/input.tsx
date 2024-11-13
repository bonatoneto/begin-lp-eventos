import { forwardRef } from "react";
import type { InputProps } from "./type";
import { useFormContext } from "react-hook-form";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, placeholder, id, type, ...rest }, ref) => {

    const { formState: { errors } } = useFormContext();
    const errorMessage = errors[id]?.message as string | undefined;

    return (
      <div className='flex flex-col w-full gap-2'>
        <label className='text-xs md:text-base font-medium' htmlFor={id}>
          {label}
        </label>
        <input
          className='border md:border-2 border-[#E5E7EB] bg-transparent px-4 py-3 rounded-full outline-none text-xs md:text-base'
          type={type}
          placeholder={placeholder}
          id={id}
          ref={ref}
          {...rest}
        />
        {errorMessage && <p className='text-light-yellow'>{errorMessage}</p>}
      </div>
    );
  },
);
