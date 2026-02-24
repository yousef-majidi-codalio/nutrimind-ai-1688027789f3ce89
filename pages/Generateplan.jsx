import { Button, Card, CardBody, CardHeader, Checkbox, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Progress, Radio, RadioGroup, Select, SelectItem, Slider, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Generateplan() {
    const [diet, setDiet] = useState('Balanced');
    const [glutenFree, setGlutenFree] = useState(false);
    const [dairyFree, setDairyFree] = useState(false);
    const [cuisine, setCuisine] = useState('Any');
    const [calories, setCalories] = useState(2000);
    const [notes, setNotes] = useState('');
    const [progress, setProgress] = useState(0);
    const [previewOpen, setPreviewOpen] = useState(false);
    const startGeneration = () => { let v = 0; const t = window.setInterval(() => { v += 10; setProgress(v); if (v >= 100) window.clearInterval(t); }, 400); };
    const reset = () => { setProgress(0); setPreviewOpen(false); };
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Preferences</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Select label="Diet" labelPlacement="outside" selectedKeys={diet ? [diet] : []} onSelectionChange={(keys) => setDiet(Array.from(keys)[0] || '')} classNames={{ trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12', label: 'text-[var(--color-text)]', popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl' }}>
      {['Balanced','Keto','Vegan','Vegetarian','Paleo'].map((d) => <SelectItem key={d}>{d}</SelectItem>)}
      </Select>
      <Checkbox isSelected={glutenFree} onValueChange={setGlutenFree} className="text-[var(--color-text)]">Gluten-free</Checkbox>
      <Checkbox isSelected={dairyFree} onValueChange={setDairyFree} className="text-[var(--color-text)]">Dairy-free</Checkbox>
      <RadioGroup label="Cuisine" orientation="horizontal" value={cuisine} onValueChange={setCuisine} classNames={{ label: 'text-[var(--color-text)]' }}>
      {['Any','Italian','Mexican','Asian'].map((c) => <Radio key={c} value={c} className="text-[var(--color-text)]">{c}</Radio>)}
      </RadioGroup>
      <div className="space-y-1">
      <span className="text-[var(--color-text)] text-sm">Calories per day: {calories}</span>
      <Slider aria-label="Calories" value={calories} onChange={setCalories} minValue={1200} maxValue={3000} step={50} className="text-[var(--color-text)]" classNames={{ track: 'bg-[var(--color-border)]', filler: 'bg-[var(--color-primary)]' }} />
      </div>
      <Textarea label="Allergies / notes" labelPlacement="outside-top" value={notes} onValueChange={setNotes} placeholder="e.g., peanuts, shellfish" classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      <Button onPress={startGeneration} className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Generate plan</Button>
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Generation progress</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Progress value={progress} classNames={{ indicator: 'bg-[var(--color-secondary)]', track: 'bg-[var(--color-border)]' }} />
      <div className="flex gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setPreviewOpen(true)}>Preview</Button>
      <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={reset}>Cancel</Button>
      </div>
      </CardBody>
      </Card>
      </div>

      <Modal isOpen={previewOpen} onClose={() => setPreviewOpen(false)} classNames={{ base: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl', backdrop: 'bg-[var(--color-background)]/50' }}>
      <ModalContent>
      <ModalHeader>Preview Plan</ModalHeader>
      <ModalBody>
      <p className="text-[var(--color-text)] text-sm">Your plan is almost ready. Confirm to apply.</p>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setPreviewOpen(false)}>Close</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Confirm</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
      </div>
    </div>
  );
}
