import React from "react";

/** Page width and side padding, shared by every section. */
export const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-6xl px-6 md:px-10 ${className}`}>{children}</div>
);

/**
 * A section with a plain, left-aligned headline. On wide screens the headline sits in the left column,
 * like the account name on a ledger page, and the content runs in the wide column beside it.
 */
export const Section = ({ id, title, lede, children }) => (
  <section id={id} className="border-t border-rule py-20 md:py-28">
    <Container className="grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
      <header>
        <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-[2.5rem]">{title}</h2>
        {lede && <p className="mt-3 text-muted">{lede}</p>}
      </header>
      <div className="min-w-0">{children}</div>
    </Container>
  </section>
);

export const Tags = ({ items }) => (
  <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export const ExternalLink = ({ href, children, className = "" }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`link font-semibold ${className}`}>
    {children}
  </a>
);
