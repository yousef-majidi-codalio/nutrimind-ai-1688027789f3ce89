import { CalendarIcon, PrinterIcon, ShareIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Input, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Currentmealplan() {
    const [selectedWeek, setSelectedWeek] = useState('Week 1');
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const [isSwapOpen, setIsSwapOpen] = useState(false);
    const [swapTarget, setSwapTarget] = useState({ day: '', meal: '' });
    const [selectedAlt, setSelectedAlt] = useState('Veggie omelette');
    const [servings, setServings] = useState('2');
    const [note, setNote] = useState('');
    const alternatives = ['Veggie omelette','Tofu stir-fry','Tuna salad','Pasta primavera'];
    const openSwap = (day, meal) => { setSwapTarget({ day, meal }); setIsSwapOpen(true); };
    const confirmSwap = () => { setIsSwapOpen(false); /* apply swap in real app */ };
    const [notes, setNotes] = useState("");
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
      <div className="rounded-xl bg-[var(--color-surface)] p-2"><CalendarIcon className="w-5 h-5 text-[var(--color-primary)]" /></div>
      <div>
      <h3 className="text-[var(--color-text)] font-semibold">Your meal plan</h3>
      <p className="text-[var(--color-text)]/70 text-sm">Week overview and actions</p>
      </div>
      </div>
      <div className="flex items-center gap-3">
      <Select
      aria-label="Select week"
      selectedKeys={selectedWeek ? [selectedWeek] : []}
      onSelectionChange={(keys) => setSelectedWeek(Array.from(keys)[0] || '')}
      classNames={{
      trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12',
      popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl'
      }}
      >
      {weeks.map((w) => <SelectItem key={w}>{w}</SelectItem>)}
      </Select>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{selectedWeek}</Chip>
      <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]"><ShareIcon className="w-4 h-4 mr-1 text-[var(--color-text)]"/>Share</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]"><PrinterIcon className="w-4 h-4 mr-1 text-[var(--color-text)]"/>Print</Button>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
      {days.map((d, di) => (
      <Card key={di} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <h4 className="text-[var(--color-text)] font-semibold">{d}</h4>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">{Math.floor(Math.random()*400)+1600} cal</Chip>
      </CardHeader>
      <CardBody className="p-3 space-y-3">
      {['Breakfast', 'Lunch', 'Dinner'].map((meal, mi) => (
      <div key={mi} className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm font-medium">{meal}</span>
      <div className="flex gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => openSwap(d, meal)}>Swap</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Details</Button>
      </div>
      </div>
      <p className="text-[var(--color-text)]/80 text-xs mt-2">Grilled chicken bowl</p>
      </div>
      ))}
      </CardBody>
      </Card>
      ))}
      </div>

      <Modal isOpen={isSwapOpen} onClose={() => setIsSwapOpen(false)} classNames={{ base: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl', backdrop: 'bg-[var(--color-background)]/50' }}>
      <ModalContent>
      <ModalHeader>Swap meal</ModalHeader>
      <ModalBody className="space-y-3">
      <p className="text-[var(--color-text)] text-sm">{swapTarget.day} • {swapTarget.meal}</p>
      <Select aria-label="Choose alternative" selectedKeys={selectedAlt ? [selectedAlt] : []} onSelectionChange={(keys) => setSelectedAlt(Array.from(keys)[0] || '')} classNames={{ trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12', popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl' }}>
      {alternatives.map((a) => <SelectItem key={a}>{a}</SelectItem>)}
      </Select>
      <Input aria-label="Servings" value={servings} onValueChange={setServings} placeholder="Servings" classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      <Textarea aria-label="Note" value={note} onValueChange={setNote} placeholder="Add a note (optional)" classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setIsSwapOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={confirmSwap}>Confirm</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>

  <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4">
      <h3 className="text-[var(--color-text)] font-semibold">Notes</h3>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      <Textarea
      aria-label="Plan notes"
      value={notes}
      onValueChange={setNotes}
      placeholder="Add notes for this week (e.g., guests on Friday, meal prep on Sunday)"
      classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }}
      />
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={() => console.log('Saved notes:', notes)}>Save notes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
