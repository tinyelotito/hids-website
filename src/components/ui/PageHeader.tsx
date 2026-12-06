import { Container } from "./Container";
import { Rule } from "./Rule";

/** The top of every inner page: label, the page's single h1, and an intro. */
export function PageHeader({
  label,
  title,
  intro,
  children,
}: {
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-navy/10 pt-14 pb-12 md:pt-20 md:pb-16">
      <Container>
        <div>
          {label && <p className="label-caps mb-4 text-navy/75">{label}</p>}
          <h1 className="max-w-4xl text-4xl md:text-6xl">{title}</h1>
          <Rule className="mt-6" />
          {intro && (
            <p className="mt-6 max-w-[62ch] text-lg text-ink/85 md:text-xl">
              {intro}
            </p>
          )}
          {children}
        </div>
      </Container>
    </header>
  );
}
