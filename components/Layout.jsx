
        import React, { useEffect, useState, useMemo } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Switch, Badge, Button, Card, CardBody, Input } from "@heroui/react";
import {
  HomeIcon,
  BookmarkIcon,
  ShoppingCartIcon,
  UserCircleIcon,
  MagnifyingGlassIcon,
  BellIcon,
  Cog6ToothIcon
} from "@heroicons/react/24/outline";
        export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
  const isCurrentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
  setIsLight(isCurrentlyLight);
  }, []);

  const toggleTheme = (val) => {
  const newTheme = val ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  setIsLight(val);
  };
        return (
            <div className="min-h-screen w-full grid grid-cols-1 md:grid-cols-[260px_1fr] bg-[var(--color-background)] text-[var(--color-text)]">
    {/* Sidebar */}
    <aside className="hidden md:flex h-full sticky top-0 left-0 flex-col gap-4 p-4 border-r border-[var(--color-border)] bg-[var(--color-surface)]/60 backdrop-blur-md">
    <Link to="/" className="flex items-center gap-2 px-3 py-3 rounded-xl hover:bg-[var(--color-background)]/60 transition-colors duration-200">
    <div className="size-9 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] flex items-center justify-center shadow-primary font-bold">AI</div>
    <span className="text-[var(--color-text)] font-semibold text-base">AI-Powered Meal Planner</span>
    </Link>
    <Card className="bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-2">
    <nav className="flex flex-col gap-1">
    <NavLink to="/" end activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl transition-colors duration-200 ${isActive ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:bg-[var(--color-background)]/60'}` }>
    <HomeIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">Home</span>
    </NavLink>
    <NavLink to="/recipes" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl transition-colors duration-200 ${isActive ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:bg-[var(--color-background)]/60'}` }>
    <BookmarkIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">Recipes</span>
    </NavLink>
    <NavLink to="/shopping-list" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl transition-colors duration-200 ${isActive ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:bg-[var(--color-background)]/60'}` }>
    <ShoppingCartIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">Shopping List</span>
    </NavLink>
    <NavLink to="/profile" activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]" className={({isActive}) => `flex items-center gap-2 px-3 py-2 rounded-xl transition-colors duration-200 ${isActive ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' : 'text-[var(--color-text)] hover:bg-[var(--color-background)]/60'}` }>
    <UserCircleIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm">Profile</span>
    </NavLink>
    </nav>
    </CardBody>
    </Card>
    <Card className="mt-auto bg-[var(--color-background)]/80 border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-4">
    <p className="text-[var(--color-text)] text-sm font-medium mb-1">Tip</p>
    <p className="text-[var(--color-text)] text-xs opacity-80">Use Generate Plan to instantly craft a balanced menu for the week.</p>
    </CardBody>
    </Card>
    </aside>

    {/* Main column */}
    <div className="flex flex-col min-h-screen">
    {/* Header / Top Navbar */}
    <Navbar maxWidth="xl" className="sticky top-0 z-50 bg-[var(--color-surface)]/80 backdrop-blur-xl border-b border-[var(--color-border)] px-4">
    <NavbarBrand className="md:hidden">
    <Link to="/" className="flex items-center gap-2">
    <div className="size-8 rounded-xl bg-[var(--color-primary)] text-[var(--color-text)] flex items-center justify-center shadow-primary font-bold">AI</div>
    <span className="text-[var(--color-text)] font-semibold text-sm">AI-Powered Meal Planner</span>
    </Link>
    </NavbarBrand>
    <NavbarContent justify="start" className="max-w-xl w-full">
    <Input
    aria-label="Search recipes"
    placeholder="Search recipes, ingredients..."
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "w-full",
    inputWrapper: "input-focus-primary rounded-xl bg-[var(--color-background)]/80 border border-[var(--color-border)]",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    />
    </NavbarContent>
    <NavbarContent justify="end" className="items-center gap-4">
    <div className="hidden md:flex items-center gap-2">
    <Switch
    size="sm"
    isSelected={isLight}
    onValueChange={toggleTheme}
    classNames={{
    wrapper: "bg-[var(--color-background)]",
    }}
    >
    <span className="text-[var(--color-text)] text-xs">{isLight ? 'Light' : 'Dark'}</span>
    </Switch>
    </div>
    <Dropdown placement="bottom-end">
    <DropdownTrigger>
    <Button isIconOnly variant="light" className="relative rounded-full w-10 h-10">
    <Badge content={3} color="danger" placement="top-right">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Badge>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl text-[var(--color-text)]" }}>
    <DropdownItem key="n1" className="text-[var(--color-text)]">Your plan is ready</DropdownItem>
    <DropdownItem key="n2" className="text-[var(--color-text)]">3 new recipe recommendations</DropdownItem>
    <DropdownItem key="n3" className="text-[var(--color-text)]">Shopping list updated</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    <Dropdown placement="bottom-end">
    <DropdownTrigger>
    <Button variant="light" className="rounded-full px-2">
    <div className="flex items-center gap-2">
    <Avatar name="EM" size="sm" className="w-7 h-7" />
    <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl text-[var(--color-text)]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger" className="text-[var(--color-text)]">Log out</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </NavbarContent>
    </Navbar>

    {/* Main content */}
    <main className="flex-1 p-4 md:p-6 bg-[var(--color-background)] text-[var(--color-text)]">
    {children}
    </main>
    </div>
    </div>
        );
        }
