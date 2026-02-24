import { CheckIcon, ClockIcon, FireIcon, MagnifyingGlassIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardHeader, Chip, Input, Progress } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [email, setEmail] = useState("");
    const heroImages = [
      "https://pixabay.com/get/g8c2a278ace0831dd137249afa32e64f2c21b6bb94be088c224c3a03556d0379535bea31d546ce574be9f9f0de7cbe78facb7f046520eacefae0b37f9f7281c76_640.jpg",
      "https://pixabay.com/get/gfd59cd52db33024c52b7938e74a40b526819179ee93df0aff74bfcdd2ded60d9ddb1fdc9fe2f3fd81790ef0d6c09e0e4a980fcae9e9c956131eddc55863dd594_640.jpg",
      "https://pixabay.com/get/gb21a8832eb621baffb8ecd25540e7550700cf60f445a17d5e744dc5b94dd51fb2171e1ad3bd6058853ed0a58adbb9502d6534653e6a214910ccf52efb5958af9_640.jpg",
      "https://pixabay.com/get/g8344d77090d4f69f20e7b93aa37368409cfb2af102f91a76d33677a995406eb73cba4a6ac24ca3152f764699189deb78c4c1e90eea1623a2330a0ae31fd6909c_640.jpg",
      "https://pixabay.com/get/gbe6a78d36002b3ccba56de67bba491e7f50151b3644e96c9f0d0a46c550182e448f646f7e21e1cd1fb1c936e76d8de422b284ae325aacf545b72865962c5ec88_640.jpg",
      "https://pixabay.com/get/gce0d123dd73022c7aac65bcdaf6321c1093ecf7d2d67fd3c737025689983cd50c68c63e780a8251fd46997f1728beda4_640.jpg",
      "https://pixabay.com/get/gb50eca59fee3b59e5e26b78213cb8d17a73577b266036fdbfb3f0db78c532605e9a55e02186dcaa90bc4fd38906058eec92af346a55b3fc4c539b8cdbd8601fb_640.jpg",
      "https://pixabay.com/get/ge5cdbf728447f148cc480d8abdcd3dd905ef283e096a20bfb60d3e3272a18b534a024b7efdaacc7ddf464ca9ef9f8f0cf6f6004eba81cf22ed574ccf55cc9470_640.jpg"
    ];
    const handleCTA = () => {
      if (!email) return;
      // In real app, submit email or navigate
      console.log('CTA clicked with email:', email);
    };
    const previewImages = [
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-10">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold leading-tight">Plan smarter meals in minutes</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg">Tell us your goals, allergies, and preferences. Our AI crafts a balanced weekly plan and shopping list you’ll actually use.</p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
      <Input
      aria-label="Email address"
      value={email}
      onValueChange={setEmail}
      placeholder="Enter your email"
      classNames={{
      inputWrapper: "rounded-xl bg-[var(--color-background)]/20 border border-[var(--color-border)] input-focus-primary",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70"
      }}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      />
      <Button onPress={handleCTA} className="rounded-xl bg-[var(--color-background)] text-[var(--color-primary-light)] font-semibold px-6">Get started</Button>
      </div>
      <div className="flex flex-wrap gap-2">
      <Chip variant="flat" className="rounded-xl bg-[var(--color-background)]/20 text-[var(--color-text)]">Personalized</Chip>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-background)]/20 text-[var(--color-text)]">Diet-aware</Chip>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-background)]/20 text-[var(--color-text)]">Time-saving</Chip>
      </div>
      </div>
      <Card className="bg-[var(--color-background)]/40 border border-[var(--color-border)] rounded-2xl shadow-primary">
      <CardBody className="p-4 md:p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {heroImages.slice(0, 8).map((src, idx) => (
      <div key={idx} className="relative overflow-hidden rounded-xl aspect-square bg-[var(--color-surface)]">
      <img src={src} alt={`Recipe ${idx+1}`} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/10" />
      </div>
      ))}
      </CardBody>
      </Card>
      </div>
      </section>

  <section className="w-full">
      <div className="text-center mb-6">
      <h2 className="text-[var(--color-text)] text-2xl md:text-3xl font-bold">Why you'll love it</h2>
      <p className="text-[var(--color-text)]/80 text-sm md:text-base">Smarter planning, less waste, more flavor.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
      {icon: <ClockIcon className='w-6 h-6 text-[var(--color-accent)]' />, title: 'Save hours weekly', desc: 'Automated plans and lists tailored to your schedule.'},
      {icon: <FireIcon className='w-6 h-6 text-[var(--color-accent)]' />, title: 'Hit your goals', desc: 'Macronutrient-aware suggestions that fit your targets.'},
      {icon: <SparklesIcon className='w-6 h-6 text-[var(--color-accent)]' />, title: 'Discover new dishes', desc: 'Curated recipes you’ll actually cook and enjoy.'}
      ].map((f, i) => (
      <Card key={i} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardHeader className="flex items-center gap-3 p-4">
      <div className="rounded-xl bg-[var(--color-surface)] p-2">{f.icon}</div>
      <h3 className="text-[var(--color-text)] font-semibold text-lg">{f.title}</h3>
      </CardHeader>
      <CardBody className="p-4 pt-0">
      <p className="text-[var(--color-text)]/80 text-sm mb-3">{f.desc}</p>
      <Chip variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)] w-fit">Included</Chip>
      </CardBody>
      </Card>
      ))}
      </div>
      </section>

  <section className="w-full">
      <div className="text-center mb-4">
      <h2 className="text-[var(--color-text)] text-2xl md:text-3xl font-bold">How it works</h2>
      <p className="text-[var(--color-text)]/80 text-sm md:text-base">From preferences to plate in three simple steps.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
      {step: '1', title: 'Set your preferences', desc: 'Diet, allergies, cuisines, calories.'},
      {step: '2', title: 'Generate your plan', desc: 'AI builds a balanced weekly menu.'},
      {step: '3', title: 'Shop & cook', desc: 'Auto-made shopping list and easy recipes.'}
      ].map((s, i) => (
      <Card key={i} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="flex items-center gap-3 p-4">
      <div className="w-8 h-8 rounded-xl bg-[var(--color-primary)]/20 text-[var(--color-primary)] flex items-center justify-center font-bold">{s.step}</div>
      <h3 className="text-[var(--color-text)] font-semibold">{s.title}</h3>
      </CardHeader>
      <CardBody className="p-4 pt-0">
      <p className="text-[var(--color-text)]/80 text-sm mb-4">{s.desc}</p>
      <Progress value={(i+1)*33.34} aria-label={`Step ${i+1}`} classNames={{
      indicator: 'bg-[var(--color-primary)]',
      track: 'bg-[var(--color-border)]'
      }} />
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
  <section className="w-full">
      <div className="flex items-end justify-between mb-4">
      <div>
      <h2 className="text-[var(--color-text)] text-2xl font-bold">Discover recipes you'll actually cook</h2>
      <p className="text-[var(--color-text)]/80 text-sm">Hand-picked ideas to match your taste.</p>
      </div>
      <Link to="/recipes">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] font-semibold">Browse recipes</Button>
      </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {previewImages.slice(0, 8).map((src, idx) => (
      <Card key={idx} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl overflow-hidden hover:shadow-[var(--color-primary)]/20 transition-all">
      <CardBody className="p-0">
      <div className="aspect-[4/3] w-full overflow-hidden">
      <img src={src} alt={`Preview ${idx+1}`} className="w-full h-full object-cover" />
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
