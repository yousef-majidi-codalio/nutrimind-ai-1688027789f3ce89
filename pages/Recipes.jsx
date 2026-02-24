import { AdjustmentsHorizontalIcon, HeartIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Checkbox, Chip, Input, Pagination, Select, SelectItem, Tooltip } from "@heroui/react";
import React, { useState } from "react";

export default function Recipes() {
    const [q, setQ] = useState('');
    const [diet, setDiet] = useState('Any');
    const [quick, setQuick] = useState(false);
    const [page, setPage] = useState(1);
    const images = [
      "https://pixabay.com/get/gd11c57c718f5abc61430983caa5febe6b24352016b27cf96e843f736f40cd67bb0f2632a2528c40dd2317051b65799ec03f349d1bc3f0abe336e891caeb84ef5_640.jpg",
      "https://pixabay.com/get/g4e57616f8e8483951cf04ce1043c680e72eb6a70e67c1471494dfdcf249ccba44a4df5caf49a5e0a48d1d61f9a5927bfeb6169affeed8d4434579722eb80c6dc_640.jpg",
      "https://pixabay.com/get/gc9cfa8aeed5a7e9a3e856cc59379a487b806d0ccaca8acf74db08a3df9985cbdd4cf46696bfb53b732dff9d07f1abd308993317761f2f97d1d5a9fcf98cdb1d2_640.jpg",
      "https://pixabay.com/get/gb8b58e6761155e9ebb2944f9e2b70873a9b5ec74f1fe5b0de8a1164536424f74aeccea02d1572f9f36287d7c04737b411aee139dfb418a042602ae6028f60e04_640.jpg",
      "https://pixabay.com/get/g2fcc47ba50ed0507d06d2b4d40bb21bc91c07bad6a90195c4be50782bc3367677d7eb1bc44e9ae220c7bfc002eea158424b3424e6f648720332e04dad7fb68ab_640.jpg",
      "https://pixabay.com/get/g86b3b644a93f16d68f0c7e3f8fe4443c18612aa144bbfcb1a7158780b738439ba263b42161975700a5782389d2bb48b8df0021f453dae3c82310f5f101076390_640.jpg",
      "https://pixabay.com/get/g3426be7eb69bd2a2695960824b9a86a360e53f0bdf38deb86f95a99c6fa0ce7ff19acebf399a5350e527f02780ffefad572db3651373e8f9de78d69becd484bc_640.jpg",
      "https://pixabay.com/get/g676dc1f136755deaf50b3debdcc5a8d56b54a5381e3fbf814dd47c0024babffce9be32edbec346e8bdd98a412f29ae423f20fafc879d72966ca140f3f8131c4b_640.jpg",
      "https://pixabay.com/get/g1a6d0fb456a71f1b5137b5ca8535098f15d36288ff4f26ab5fae66c5d7dc316c9ffe52847e9ff3379c9568d11c251619d070bf540bdb2cea80e8e4d4cbce92d0_640.jpg",
      "https://pixabay.com/get/g9951bcc91da1fe59c682485540b2dac2feeb5e9da165323b149aba4c7148a763363168daec1e97fdb4eeeb82cbd4950592a3dc582f8b7f0af099ac432cb3404d_640.jpg",
      "https://pixabay.com/get/g2538f5c104e36b108def7e32c0a3f67b80d7046332f4ed2433a4157b04bf5f3174b683444ab02ac4e9fae68dd68cc3c4066db4b6f9da191cd0748106f05ce5f0_640.jpg",
      "https://pixabay.com/get/g9a775a352f7a462cb58e4d71b0faa91d897f3568b006e34c85a859a4862f673ddcbbb67884e12bda1e2300c96fdd99dd2488732944e1efbbea1303dab01bff82_640.jpg",
      "https://pixabay.com/get/g3905a248baa7e0c36f7f90e4806ab6bab6ab11bb945dd02c4cd602a8bcd073982b290ddc55e4882b5f4d34bbc6fea178f2d7b827a46076cca58d24897e50d7b5_640.jpg",
      "https://pixabay.com/get/g701809f984c6d17ab268a72702a4b6500c0c7c5bd6005325fea7558d0efb33855ab723a048b72fa9bccd60d4bfe19057862cc44c3e2adcf276ad2991418e67bc_640.jpg",
      "https://pixabay.com/get/gcf6bb01bcc42e8654c2be54993283acfb7017e77eadb4a2ca2e59b61c9bace3ae11ca4a7b33f544e52f9cb1cff1aff6c872b469b7c21ef5fba98b10832f13499_640.jpg",
      "https://pixabay.com/get/g87500f68cee6bb50c714561fb61f943a5930aa90cb5d9f6579efad0bbf4fcfbfa43fe1ffdd1654d7b019d964c57dbba681960b3768747f73fa8e363f02f951cb_640.jpg",
      "https://pixabay.com/get/gc307a92147fa975dd9bae8c71fe40f7649c7fac5e4abca11f3e5bcda6a5a7b06119907c1e27880d19550f68cbe9ede65b31e1ec5dabf1992b5388eddce951277_640.jpg",
      "https://pixabay.com/get/ged9f53b8721c11a89a4af419499edfd9da5f17185c29135b5b97f4c772868895cf1d3ed6087708fd84f728a42f8d732b_640.jpg",
      "https://pixabay.com/get/g3b5cf141de68352eaafe2c710bac1c0aa358ad53649a06a966079bf6e504631d584485be90fd900ede1d2a3419bd9c952393d493d17b13fd56b9ad01d547b8da_640.jpg",
      "https://pixabay.com/get/g438e0ae48218cbf0216d2fa2e9f7296c76af84b90243b627767c00e76242adc6b0d79a9796deefefb28680a5be966809edc0d7d05a9835a4271bdc0e6ca05fbf_640.jpg"
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
      <div className="md:col-span-2">
      <Input aria-label="Search recipes" value={q} onValueChange={setQ} placeholder="Search recipes" startContent={<MagnifyingGlassIcon className='w-4 h-4 text-[var(--color-text)]' />} classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      </div>
      <Select label="Diet" labelPlacement="outside-top" selectedKeys={diet ? [diet] : []} onSelectionChange={(keys) => setDiet(Array.from(keys)[0] || '')} classNames={{ trigger: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)] h-12', label: 'text-[var(--color-text)]', popoverContent: 'bg-[var(--color-background)] text-[var(--color-text)] rounded-xl' }}>
      {['Any','Balanced','Keto','Vegan','Vegetarian'].map((d) => <SelectItem key={d}>{d}</SelectItem>)}
      </Select>
      <div className="flex items-center gap-3">
      <Checkbox isSelected={quick} onValueChange={setQuick} className="text-[var(--color-text)]">Under 30m</Checkbox>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Apply</Button>
      </div>
      </CardBody>
      </Card>
      <div className="flex flex-wrap gap-2">
      {quick && <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">Under 30m</Chip>}
      {diet !== 'Any' && <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">{diet}</Chip>}
      </div>
      </section>
  <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.slice((page-1)*8, page*8).map((src, i) => (
      <Card key={`${page}-${i}`} className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardBody className="p-0">
      <div className="aspect-[4/3] w-full">
      <img src={src} alt={`Recipe ${i+1}`} className="w-full h-full object-cover" />
      </div>
      <div className="p-3 flex items-center justify-between">
      <Chip size="sm" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Easy</Chip>
      <div className="flex gap-2">
      <Tooltip content={<span className='text-[var(--color-text)] text-xs'>Save recipe</span>}>
      <Button isIconOnly variant="light" className="rounded-full w-9 h-9"><HeartIcon className="w-5 h-5 text-[var(--color-accent)]" /></Button>
      </Tooltip>
      <Button size="sm" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Open</Button>
      </div>
      </div>
      </CardBody>
      </Card>
      ))}
      </div>
      <div className="flex justify-center mt-6">
      <Pagination total={Math.ceil(images.length/8)} page={page} onChange={setPage} className="text-[var(--color-text)]" />
      </div>
      </section>
      </div>
    </div>
  );
}
