/** First tab stop on every page. Targets `<main id="main">`. */
export function SkipLink({ target = 'main' }: { target?: string }) {
  return (
    <a className="wa-skip" href={`#${target}`}>
      Skip to content
    </a>
  );
}
