import { tv } from "tailwind-variants";

type ContentProps = {
  children: React.ReactNode;
  size?: "fullHeight";
  htmlTag?: keyof JSX.IntrinsicElements;
};

export function PageContent({ children, size, htmlTag = "div" }: ContentProps) {
  const Component = htmlTag as keyof JSX.IntrinsicElements;

  const pageContent = tv({
    base: " max-w-[1440px] mx-auto px-10 z-20",
    variants: {
      size: {
        fullHeight: "min-h-screen max-w-[1440px] mx-auto px-10 z-20",
      },
    },
  });

  return <Component className={pageContent({ size })}>{children}</Component>;
}
