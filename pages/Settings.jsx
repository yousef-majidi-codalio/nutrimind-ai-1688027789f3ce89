import { Button, Card, CardBody, CardHeader, Checkbox, Select, SelectItem, Switch, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Settings() {
    const [vegan, setVegan] = useState(false);
    const [keto, setKeto] = useState(false);
    const [cuisine, setCuisine] = useState('Any');
    const [allergies, setAllergies] = useState('');
    const [emailN, setEmailN] = useState(true);
    const [pushN, setPushN] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Preferences</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Checkbox isSelected={vegan} onValueChange={setVegan} className="text-[var(--color-text)]">Vegan</Checkbox>
      <Checkbox isSelected={keto} onValueChange={setKeto} className="text-[var(--color-text)]">Keto</Checkbox>
      <Select label="Cuisine" labelPlacement="outside-top" selectedKeys={cuisine ? [cuisine] : []} onSelectionChange={(keys) => setCuisine(Array.from(keys)[0] || '')} classNames={{ trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12', label: 'text-[var(--color-text)]', popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl' }}>
      {['Any','Italian','Mexican','Asian'].map((c) => <SelectItem key={c}>{c}</SelectItem>)}
      </Select>
      <Textarea label="Allergies" labelPlacement="outside-top" value={allergies} onValueChange={setAllergies} placeholder="e.g., peanuts" classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Save preferences</Button>
      </div>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Notifications</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)]">Email updates</span>
      <Switch isSelected={emailN} onValueChange={setEmailN} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)]">Push notifications</span>
      <Switch isSelected={pushN} onValueChange={setPushN} />
      </div>
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Save notifications</Button>
      </div>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
