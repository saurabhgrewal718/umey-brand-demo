import { useState, ReactNode } from "react";

export type AccItem = { id: string; label: string; body: ReactNode };

export default function Accordion({ items }: { items: AccItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="acc">
      {items.map((it) => {
        const isOpen = open === it.id;
        return (
          <div key={it.id} className="acc-item">
            <button className="acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : it.id)}>
              <span>{it.label}</span>
              <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <div className="acc-body">{it.body}</div>}
          </div>
        );
      })}
    </div>
  );
}
