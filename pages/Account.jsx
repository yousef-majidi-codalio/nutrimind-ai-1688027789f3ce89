import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Account() {
    const [name, setName] = useState('Evelyn Moore');
    const [email, setEmail] = useState('evelyn@example.com');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl max-w-2xl">
      <CardHeader className="p-4"><h3 className="text-[var(--color-text)] font-semibold">Account</h3></CardHeader>
      <CardBody className="p-4 space-y-4">
      <Input label="Full name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} classNames={{ inputWrapper: 'rounded-xl bg-[var(--color-background)]/70 border border-[var(--color-border)]', label: 'text-[var(--color-text)]', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/70' }} />
      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => console.log('Saved', {name,email})}>Save account</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
