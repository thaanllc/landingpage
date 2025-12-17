import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface ObjectionItem {
  objection: string;
  answer: string;
}

interface ObjectionAccordionProps {
  items: ObjectionItem[];
}

export function ObjectionAccordion({ items }: ObjectionAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          value={`item-${index}`}
          className="border-b border-border"
        >
          <AccordionTrigger className="text-left font-display text-lg font-medium text-foreground hover:text-accent hover:no-underline py-5">
            "{item.objection}"
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
