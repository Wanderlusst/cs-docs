import { type ComponentPropsWithoutRef } from "react";
import { Pre } from "~/components/mdx/Pre";
import { MermaidDiagram } from "~/components/mdx/MermaidDiagram";
import { Callout } from "~/components/ui/Callout";
import { slugify } from "~/lib/utils";
import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h1: (props: ComponentPropsWithoutRef<"h1">) => (
    <h1
      className="mb-6 mt-2 font-heading text-4xl font-bold tracking-tight text-text-primary md:text-5xl"
      {...props}
    />
  ),
  h2: (props: ComponentPropsWithoutRef<"h2">) => {
    const id = slugify(String(props.children));
    return (
      <h2
        id={id}
        className="mb-4 mt-10 scroll-mt-24 font-heading text-2xl font-semibold text-text-primary md:text-3xl"
        {...props}
      />
    );
  },
  h3: (props: ComponentPropsWithoutRef<"h3">) => {
    const id = slugify(String(props.children));
    return (
      <h3
        id={id}
        className="mb-3 mt-8 scroll-mt-24 font-heading text-xl font-semibold text-text-primary"
        {...props}
      />
    );
  },
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mb-4 leading-7 text-text-secondary" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="mb-4 list-disc space-y-2 pl-6 text-text-secondary"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="mb-4 list-decimal space-y-2 pl-6 text-text-secondary"
      {...props}
    />
  ),
  li: (props: ComponentPropsWithoutRef<"li">) => (
    <li className="leading-7" {...props} />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      className="font-medium text-accent underline-offset-4 hover:underline"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-4 border-l-4 border-accent pl-4 italic text-text-secondary"
      {...props}
    />
  ),
  table: (props: ComponentPropsWithoutRef<"table">) => (
    <div className="my-6 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm" {...props} />
    </div>
  ),
  thead: (props: ComponentPropsWithoutRef<"thead">) => (
    <thead className="border-b border-border bg-surface" {...props} />
  ),
  th: (props: ComponentPropsWithoutRef<"th">) => (
    <th
      className="px-4 py-3 text-left font-semibold text-text-primary"
      {...props}
    />
  ),
  td: (props: ComponentPropsWithoutRef<"td">) => (
    <td className="border-t border-border px-4 py-3 text-text-secondary" {...props} />
  ),
  hr: () => <hr className="my-8 border-border" />,
  code: (props: ComponentPropsWithoutRef<"code">) => (
    <code
      className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm text-accent"
      {...props}
    />
  ),
  pre: Pre,
  Callout,
  Mermaid: MermaidDiagram,
};
