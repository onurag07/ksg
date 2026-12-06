import { ChevronDownIcon } from "@/components/ui/Icons";

export interface AccordionItemData {
  id: string;
  title: string;
  body: string;
}

export function AccordionGroup({
  items,
}: {
  items: Array<AccordionItemData & { defaultOpen?: boolean }>;
}) {
  return (
    <div className="accordion-group">
      {items.map((item) => (
        <details key={item.id} className="accordion-item" open={item.defaultOpen}>
          <summary className="accordion-summary">
            <span>{item.title}</span>
            <ChevronDownIcon />
          </summary>
          <div className="accordion-body">
            <p>{item.body}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
