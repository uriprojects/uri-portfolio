interface SectionLabelProps {
  children: React.ReactNode;
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="text-xs uppercase tracking-widest text-[var(--muted)] mb-4">
      {children}
    </p>
  );
}
