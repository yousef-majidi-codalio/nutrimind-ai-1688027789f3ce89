import { ArrowRightIcon, CalendarIcon, ClockIcon, FireIcon, StarIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Progress, Tab, Tabs, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Dashboard() {
    const [day, setDay] = useState('Mon');
    const recImages = [
      "https://pixabay.com/get/gd11c57c718f5abc61430983caa5febe6b24352016b27cf96e843f736f40cd67bb0f2632a2528c40dd2317051b65799ec03f349d1bc3f0abe336e891caeb84ef5_640.jpg",
      "https://pixabay.com/get/g4e57616f8e8483951cf04ce1043c680e72eb6a70e67c1471494dfdcf249ccba44a4df5caf49a5e0a48d1d61f9a5927bfeb6169affeed8d4434579722eb80c6dc_640.jpg",
      "https://pixabay.com/get/gc9cfa8aeed5a7e9a3e856cc59379a487b806d0ccaca8acf74db08a3df9985cbdd4cf46696bfb53b732dff9d07f1abd308993317761f2f97d1d5a9fcf98cdb1d2_640.jpg",
      "https://pixabay.com/get/gb8b58e6761155e9ebb2944f9e2b70873a9b5ec74f1fe5b0de8a1164536424f74aeccea02d1572f9f36287d7c04737b411aee139dfb418a042602ae6028f60e04_640.jpg",
      "https://pixabay.com/get/g2fcc47ba50ed0507d06d2b4d40bb21bc91c07bad6a90195c4be50782bc3367677d7eb1bc44e9ae220c7bfc002eea158424b3424e6f648720332e04dad7fb68ab_640.jpg",
      "https://pixabay.com/get/g86b3b644a93f16d68f0c7e3f8fe4443c18612aa144bbfcb1a7158780b738439ba263b42161975700a5782389d2bb48b8df0021f453dae3c82310f5f101076390_640.jpg",
      "https://pixabay.com/get/g3426be7eb69bd2a2695960824b9a86a360e53f0bdf38deb86f95a99c6fa0ce7ff19acebf399a5350e527f02780ffefad572db3651373e8f9de78d69becd484bc_640.jpg",
      "https://pixabay.com/get/g676dc1f136755deaf50b3debdcc5a8d56b54a5381e3fbf814dd47c0024babffce9be32edbec346e8bdd98a412f29ae423f20fafc879d72966ca140f3f8131c4b_640.jpg"
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {[
      {title: 'Meals planned', value: 14, icon: <CalendarIcon className='w-5 h-5 text-[var(--color-primary)]' />},
      {title: 'Calories/day', value: 2100, icon: <FireIcon className='w-5 h-5 text-[var(--color-accent)]' />},
      {title: 'Prep time avg', value: '25m', icon: <ClockIcon className='w-5 h-5 text-[var(--color-secondary)]' />},
      {title: 'New recipes', value: 5, icon: <StarIcon className='w-5 h-5 text-[var(--color-primary)]' />}
      ].map((s, i) => (
      <Card key={i} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center gap-3">
      <div className="rounded-xl bg-[var(--color-surface)] p-2">{s.icon}</div>
      <div>
      <p className="text-[var(--color-text)]/70 text-xs">{s.title}</p>
      <p className="text-[var(--color-text)] text-lg font-semibold">{s.value}</p>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2 bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold">Progress toward goals</h3>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">This week</Chip>
      </CardHeader>
      <CardBody className="p-4 space-y-4">
      {[
      {label: 'Protein', value: 72},
      {label: 'Carbs', value: 58},
      {label: 'Fats', value: 65}
      ].map((m, i) => (
      <div key={i}>
      <div className="flex items-center justify-between mb-1">
      <span className="text-[var(--color-text)] text-sm">{m.label}</span>
      <span className="text-[var(--color-text)] text-sm">{m.value}%</span>
      </div>
      <Progress value={m.value} classNames={{ indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]' }} />
      </div>
      ))}
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] font-semibold">Saved recipes</h3>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">Updated</Chip>
      </CardHeader>
      <CardBody className="p-4">
      <p className="text-[var(--color-text)]/80 text-sm mb-4">You have 12 saved recipes this month.</p>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">View saved</Button>
      </CardBody>
      </Card>
      </div>
      </section>
  <section className="w-full">
      <div className="flex items-center justify-between mb-3">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">Current plan</h3>
      <Tooltip content={<span className='text-[var(--color-text)] text-xs'>Open planner</span>}>
      <Button className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Open</Button>
      </Tooltip>
      </div>
      <Tabs selectedKey={day} onSelectionChange={setDay} classNames={{
      tabList: 'bg-[var(--color-surface)]/60 rounded-xl p-1',
      cursor: 'bg-[var(--color-primary)] rounded-lg',
      tab: 'rounded-lg text-[var(--color-text)]'
      }}>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
      <Tab key={d} title={d}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
      {['Breakfast', 'Lunch', 'Dinner'].map((meal, i) => (
      <Card key={i} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 space-y-3">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] font-medium">{meal}</span>
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{Math.floor(Math.random()*500)+300} cal</Chip>
      </div>
      <p className="text-[var(--color-text)]/80 text-sm">Suggested: Protein bowl with grains</p>
      <div className="flex gap-2">
      <Button size="sm" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Swap</Button>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      </Tab>
      ))}
      </Tabs>
      </section>
  <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex flex-wrap gap-3">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Generate plan</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Explore recipes</Button>
      <Button variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Open shopping list</Button>
      </CardBody>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {recImages.slice(0, 8).map((src, i) => (
      <Card key={i} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="p-0">
      <div className="aspect-[4/3] w-full">
      <img src={src} alt={`Recommendation ${i+1}`} className="w-full h-full object-cover" />
      </div>
      <div className="p-3 flex items-center justify-between">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">High-protein</Chip>
      <Button size="sm" className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Save</Button>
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
