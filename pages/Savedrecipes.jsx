import { Button, Card, CardBody, Checkbox, Chip } from "@heroui/react";
import React, { useState } from "react";

export default function Savedrecipes() {
    const [selectAll, setSelectAll] = useState(false);
    const [items, setItems] = useState([
      "https://pixabay.com/get/gd11c57c718f5abc61430983caa5febe6b24352016b27cf96e843f736f40cd67bb0f2632a2528c40dd2317051b65799ec03f349d1bc3f0abe336e891caeb84ef5_640.jpg",
      "https://pixabay.com/get/g4e57616f8e8483951cf04ce1043c680e72eb6a70e67c1471494dfdcf249ccba44a4df5caf49a5e0a48d1d61f9a5927bfeb6169affeed8d4434579722eb80c6dc_640.jpg",
      "https://pixabay.com/get/gc9cfa8aeed5a7e9a3e856cc59379a487b806d0ccaca8acf74db08a3df9985cbdd4cf46696bfb53b732dff9d07f1abd308993317761f2f97d1d5a9fcf98cdb1d2_640.jpg",
    ]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <div className="flex items-center justify-between mb-2">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">Your saved recipes</h2>
      <div className="flex items-center gap-3">
      <Checkbox isSelected={selectAll} onValueChange={setSelectAll} className="text-[var(--color-text)]">Select all</Checkbox>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setItems([])}>Unsave selected</Button>
      </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((it, i) => (
      <Card key={i} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="p-0">
      <img src={it} alt={`Saved ${i+1}`} className="w-full h-40 object-cover" />
      <div className="p-3 flex items-center justify-between">
      <Checkbox isSelected={selectAll} className="text-[var(--color-text)]">Select</Checkbox>
      <div className="flex gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Unsave</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </div>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
