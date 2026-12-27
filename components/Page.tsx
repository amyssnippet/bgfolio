import type { ReactNode } from "react";
import Field, { type FieldName } from "./Field";
import Title from "./Title";

export function PageHead({
  title,
  field,
  caption,
  children,
}: {
  title: string[];
  field: FieldName;
  caption?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-head">
      <Field name={field} />
      <div className="wrap">
        <Title lines={title} />
        {children && <p className="lede">{children}</p>}
        {caption && <p className="caption">{caption}</p>}
      </div>
    </header>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="section wrap">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export type Entry = { title: string; org: string; date: string };

export function Entries({ items }: { items: Entry[] }) {
  return (
    <ul className="entries">
      {items.map((item) => (
        <li key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.org}</p>
          <span>{item.date}</span>
        </li>
      ))}
    </ul>
  );
}
