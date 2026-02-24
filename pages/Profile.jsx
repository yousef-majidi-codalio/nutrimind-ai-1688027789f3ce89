import { Avatar, Button, Card, CardBody, CardHeader, Chip } from "@heroui/react";
import React from "react";

export default function Profile() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Avatar name="E M" className="w-12 h-12" />
      <div>
      <h3 className="text-[var(--color-text)] font-semibold">Evelyn Moore</h3>
      <p className="text-[var(--color-text)]/70 text-sm">evelyn@example.com</p>
      </div>
      </div>
      <Button className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Edit profile</Button>
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4 flex items-center justify-between">
      <h4 className="text-[var(--color-text)] font-semibold">Preferences</h4>
      <Button size="sm" className="rounded-xl bg-[var(--color-secondary)] text-[var(--color-text)]">Manage</Button>
      </CardHeader>
      <CardBody className="p-4 flex flex-wrap gap-2">
      {['Balanced','Under 30m','Italian'].map((p, i) => (
      <Chip key={i} className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">{p}</Chip>
      ))}
      </CardBody>
      </Card>
      </section>
  <section className="w-full">
      <Card className="bg-[var(--color-background)]/60 border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-4"><h4 className="text-[var(--color-text)] font-semibold">Recent activity</h4></CardHeader>
      <CardBody className="p-4 space-y-3">
      {[
      {t:'Saved a recipe', m:'Soba noodle bowl'},
      {t:'Generated a plan', m:'Week 3'},
      {t:'Updated preferences', m:'Added Vegan'}
      ].map((a, i) => (
      <div key={i} className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-between">
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">{a.t}</p>
      <p className="text-[var(--color-text)]/80 text-xs">{a.m}</p>
      </div>
      <Chip size="sm" className="rounded-xl bg-[var(--color-background)]/40 text-[var(--color-text)]">Now</Chip>
      </div>
      ))}
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
