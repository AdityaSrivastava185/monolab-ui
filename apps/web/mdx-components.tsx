import type { MDXComponents } from "mdx/types";

/* MDX elements mapped to the site's prose styling — same tokens and classes
   the docs pages use, so MDX content renders with the established design. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-3xl font-normal">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="scroll-m-20 border-b border-brand-gray-darker pb-2 text-2xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => <h3 className="text-xl">{children}</h3>,
    p: ({ children }) => <p className="text-lg leading-7">{children}</p>,
    ul: ({ children }) => (
      <ul className="my-6 ml-6 list-disc space-y-2">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="my-6 ml-6 list-decimal space-y-2">{children}</ol>
    ),
    li: ({ children }) => <li className="leading-7">{children}</li>,
    strong: ({ children }) => (
      <strong className="font-medium text-foreground">{children}</strong>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="font-medium text-foreground underline underline-offset-4"
      >
        {children}
      </a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-brand-gray-darker pl-4 text-muted">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="border-brand-gray-darker" />,
    code: ({ children }) => (
      <code className="rounded-md bg-brand-tag-bg px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="my-6 overflow-x-auto rounded-xl border border-brand-gray-darker bg-background-secondary p-5 font-mono text-sm leading-relaxed text-foreground/80 [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0">
        {children}
      </pre>
    ),
    table: ({ children }) => (
      <div className="my-6 overflow-x-auto rounded-xl border border-brand-gray-darker bg-surface">
        <table className="w-full text-left text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="bg-surface-dark px-4 py-2.5 text-left font-mono text-xs font-normal uppercase tracking-widest text-muted">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-t border-brand-gray-darker px-4 py-3 align-top text-foreground/80">
        {children}
      </td>
    ),
    img: ({ alt, src }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt ?? ""} className="rounded-xl border border-brand-gray-darker" />
    ),
    ...components,
  };
}
