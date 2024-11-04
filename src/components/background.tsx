export function Background({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="absolute inset-0 z-30 bg-wave-1 bg-cover bg-no-repeat">
        <div className="relative z-40">
          {children}
        </div>
      </div>
    </div>
  );
}
