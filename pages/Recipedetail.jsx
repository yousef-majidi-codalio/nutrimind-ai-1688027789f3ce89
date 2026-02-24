import { HeartIcon, StarIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Checkbox, Chip, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";
import { useParams } from "react-router-dom";

export default function Recipedetail() {
    const { id } = useParams();
    const headerImage = "https://pixabay.com/get/gd11c57c718f5abc61430983caa5febe6b24352016b27cf96e843f736f40cd67bb0f2632a2528c40dd2317051b65799ec03f349d1bc3f0abe336e891caeb84ef5_640.jpg";
    const [checked, setChecked] = useState([]);
    const [open, setOpen] = useState(false);
    const [day, setDay] = useState('Mon');
    const [meal, setMeal] = useState('Dinner');
    const ingredients = ['Chicken breast','Brown rice','Broccoli','Olive oil','Garlic','Lemon'];
    const steps = ['Marinate chicken with lemon and garlic.','Cook brown rice as per package.','Sauté broccoli until tender.','Grill chicken and serve over rice with broccoli.'];
    const toggle = (idx) => setChecked((prev) => prev.includes(idx) ? prev.filter(i => i!==idx) : [...prev, idx]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="p-0">
      <div className="w-full aspect-[16/9]">
      <img src={headerImage} alt="Recipe" className="w-full h-full object-cover" />
      </div>
      <div className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div className="flex items-center gap-3">
      <Avatar name="Chef" className="w-10 h-10" />
      <div>
      <h1 className="text-[var(--color-text)] text-xl font-semibold">Recipe #{id}</h1>
      <div className="flex gap-2 mt-1">
      <Chip size="sm" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">30m</Chip>
      <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">Easy</Chip>
      </div>
      </div>
      </div>
      <div className="flex items-center gap-2">
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]"><StarIcon className="w-4 h-4 mr-1 text-[var(--color-accent)]"/>Rate</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]"><HeartIcon className="w-4 h-4 mr-1 text-[var(--color-text)]"/>Save</Button>
      </div>
      </div>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Ingredients</h3></CardHeader>
      <CardBody className="p-4 space-y-2">
      {ingredients.map((ing, i) => (
      <div key={i} className="flex items-center justify-between">
      <Checkbox isSelected={checked.includes(i)} onValueChange={() => toggle(i)} className="text-[var(--color-text)]">{ing}</Checkbox>
      <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">x1</Chip>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="lg:col-span-2 bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold">Directions</h3>
      <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]" onPress={() => setOpen(true)}>Add to plan</Button>
      </CardHeader>
      <CardBody className="p-4 space-y-3">
      {steps.map((s, i) => (
      <div key={i} className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] text-sm"><span className="font-semibold">Step {i+1}:</span> {s}</p>
      </div>
      ))}
      </CardBody>
      </Card>

      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Nutrition</h3></CardHeader>
      <CardBody className="p-4 grid grid-cols-2 gap-3">
      {[
      {k:'Calories', v:'520'},
      {k:'Protein', v:'32g'},
      {k:'Carbs', v:'48g'},
      {k:'Fat', v:'22g'}
      ].map((n, i) => (
      <div key={i} className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <p className="text-[var(--color-text)] text-sm font-medium">{n.k}</p>
      <p className="text-[var(--color-text)]/80 text-sm">{n.v}</p>
      </div>
      ))}
      </CardBody>
      </Card>
      </div>

      <Modal isOpen={open} onClose={() => setOpen(false)} classNames={{ base: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl', backdrop: 'bg-[var(--color-background)]/50' }}>
      <ModalContent>
      <ModalHeader>Add to plan</ModalHeader>
      <ModalBody className="space-y-3">
      <Select label="Day" labelPlacement="outside-top" selectedKeys={day ? [day] : []} onSelectionChange={(keys) => setDay(Array.from(keys)[0] || '')} classNames={{ trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12', label: 'text-[var(--color-text)]', popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl' }}>
      {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d) => <SelectItem key={d}>{d}</SelectItem>)}
      </Select>
      <Select label="Meal" labelPlacement="outside-top" selectedKeys={meal ? [meal] : []} onSelectionChange={(keys) => setMeal(Array.from(keys)[0] || '')} classNames={{ trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12', label: 'text-[var(--color-text)]', popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl' }}>
      {['Breakfast','Lunch','Dinner'].map((m) => <SelectItem key={m}>{m}</SelectItem>)}
      </Select>
      </ModalBody>
      <ModalFooter>
      <Button variant="light" className="rounded-xl text-[var(--color-text)]" onPress={() => setOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => setOpen(false)}>Confirm</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>

      </div>
    </div>
  );
}
