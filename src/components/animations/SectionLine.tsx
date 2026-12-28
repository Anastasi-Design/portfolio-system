/** Лінія accent на всю ширину під секцією. Усередині ScrollReveal малюється зліва направо («Зменшити рух» — проявляється). */
export function SectionLine() {
  return <div aria-hidden="true" data-reveal="line" className="h-2 w-full shrink-0 bg-accent" />;
}
