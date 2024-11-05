import { tv } from "tailwind-variants";

type FormButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
  variant: "white" | "redLight"
};

export function FormButton({ children, onClick, variant }: FormButtonProps) {
  const formButton = tv({
    base: "px-6 py-2 rounded-full text-xs md:text-base font-black uppercase font-red-hat-display",
    variants: {
      variant: {
        white: "bg-red-light text-dark-red",
        redLight: "bg-medium-red text-red-light"
      }
    }
  })

  return (
    <button
      onClick={onClick}
      type='button'
      className={formButton({ variant })}>
      {children}
    </button>
  );
}
