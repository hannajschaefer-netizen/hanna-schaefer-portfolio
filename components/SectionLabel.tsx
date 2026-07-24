type SectionLabelProps = {
  children: React.ReactNode;
  light?: boolean;
};

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <p className={`section-label${light ? " section-label--light" : ""}`}>
      <span aria-hidden="true" />
      {children}
    </p>
  );
}
