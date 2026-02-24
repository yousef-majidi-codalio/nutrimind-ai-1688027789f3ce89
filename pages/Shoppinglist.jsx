import { ShareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Accordion, AccordionItem, Button, Card, CardBody, Checkbox, Chip, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Shoppinglist() {
    const [q, setQ] = useState('');
    const [total, setTotal] = useState(24);
    const [checked, setChecked] = useState({});
    const toggle = (key, val) => setChecked((prev) => ({ ...prev, [key]: val }));
    const data = {
      Produce: ['Bananas','Spinach','Tomatoes','Onions'],
      Dairy: ['Milk','Yogurt','Cheddar'],
      Pantry: ['Olive oil','Rice','Canned beans']
    };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
      <div>
      <h3 className="text-[var(--color-text)] font-semibold mb-1">Your shopping list</h3>
      <Input aria-label="Search list" value={q} onValueChange={setQ} placeholder="Search items" classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      </div>
      <div className="flex items-center gap-2">
      <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">Total: {total} items</Chip>
      </div>
      <div className="flex items-center gap-2 md:justify-end">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]"><ShareIcon className="w-4 h-4 mr-1 text-[var(--color-text)]"/>Share</Button>
      <Button className="rounded-xl bg-[var(--color-accent)] text-[var(--color-text)]" onPress={() => setTotal(0)}><TrashIcon className="w-4 h-4 mr-1 text-[var(--color-text)]"/>Clear purchased</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <Accordion defaultExpandedKeys={["Produce","Dairy"]} className="rounded-2xl">
      {Object.entries(data).map(([cat, items]) => (
      <AccordionItem key={cat} title={<span className="text-[var(--color-text)]">{cat}</span>} className="text-[var(--color-text)]">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-3 space-y-2">
      {items.map((it, i) => (
      <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <Checkbox isSelected={checked[`${cat}-${i}`] || false} onValueChange={(v) => toggle(`${cat}-${i}`, v)} className="text-[var(--color-text)]">{it}</Checkbox>
      <div className="flex items-center gap-2">
      <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">1</Chip>
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">-</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">+</Button>
      </div>
      </div>
      ))}
      </CardBody>
      </Card>
      </AccordionItem>
      ))}
      </Accordion>
      </section>
      </div>
    </div>
  );
}
