import { tv } from "tailwind-variants";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "light"
};

export function LinkButton({ children, href, variant }: ButtonProps) {
  const button = tv({
    base: "px-6 py-2 rounded-full bg-primary-violet text-xs md:text-base text-red-light font-bold uppercase font-red-hat-display",
    variants: {
      variant: {
        light: "bg-red-light text-dark-red"
      }
    }
  });

  return (
    <a
      href={href}
      className={button({ variant })}>
      {children}
    </a>
  );
}
