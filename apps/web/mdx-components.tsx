import type { MDXComponents } from "mdx/types";

/* MDX elements mapped to the docs typography — tokens only, matching the
   three-column docs design (Firecrawl-style). */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => (
      <h1
        {...props}
        className="text-4xl font-light tracking-tight text-foreground"
      >
        {children}
      </h1>
    ),

    h2: ({ children, ...props }) => (
      <h2
        {...props}
        className="scroll-mt-24 pb-3 pt-8 text-2xl font-light tracking-tight text-foreground"
      >
        {children}
      </h2>
    ),

    h3: ({ children, ...props }) => (
      <h3
        {...props}
        className="scroll-mt-24 pb-2 pt-5 text-xl font-light text-foreground"
      >
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-[15px] leading-relaxed text-foreground/80">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="my-6 ml-6 list-disc space-y-2">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="my-6 ml-6 list-decimal space-y-2">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="text-[15px] leading-relaxed text-foreground/80">
        {children}
      </li>
    ),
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
      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-foreground">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="my-6 overflow-x-auto rounded-xl border border-brand-gray-darker bg-surface p-5 font-mono text-sm leading-relaxed text-foreground/80 [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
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
