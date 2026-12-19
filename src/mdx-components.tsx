import type { MDXComponents } from "mdx/types";

/** Styling for real-wedding case studies written in MDX. */
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-10 mb-3 font-serif text-3xl font-semibold text-ink" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-2 font-serif text-2xl font-semibold text-ink" {...props} />,
  p: (props) => <p className="mt-4 text-lg leading-relaxed text-ink-soft" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-ink-soft" {...props} />,
  blockquote: (props) => (
    <blockquote className="my-8 border-l-4 border-gold pl-5 font-serif text-2xl text-maroon italic" {...props} />
  ),
  a: (props) => <a className="font-semibold text-maroon underline underline-offset-4" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
