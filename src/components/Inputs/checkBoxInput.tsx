import { forwardRef } from "react";
import type { CheckBoxInputProps } from "./type";

export const CheckBoxInput = forwardRef<HTMLInputElement, CheckBoxInputProps>(
  ({ id, label, value, onChange, ...rest }, ref) => {
    return (
      <div className='flex items-center gap-2'>
        <label className='text-base' htmlFor={id}>
          {label}
        </label>
        <input
          id={id}
          className='bg-transparent rounded-full border-2 appearance-none w-5 h-5 checked:bg-red-light checked:border-none cursor-pointer whitespace-nowrap'
          type='checkbox'
          value={value}
          ref={ref}
          onChange={onChange}
          {...rest}
        />
      </div>
    );
  },
);
