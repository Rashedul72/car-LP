"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Car,
  DollarSign,
  Filter,
  Gauge,
  Menu,
  Shield,
  Search,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const FinanceCalculator = dynamic(
  () => import("@/components/finance-calculator").then((mod) => mod.FinanceCalculator),
  {
    loading: () => (
      <Card>
        <CardContent className="p-6 text-sm text-slate-500">Loading calculator…</CardContent>
      </Card>
    ),
  }
);

const cars = [
  {
    id: 1,
    name: "2024 Tesla Model Y Long Range",
    make: "Tesla",
    model: "Model Y",
    fuel: "Electric",
    body: "SUV",
    year: 2024,
    price: 42990,
    mileage: "8,120 mi",
    badge: "Price Drop",
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "2023 Toyota RAV4 Hybrid XLE",
    make: "Toyota",
    model: "RAV4",
    fuel: "Hybrid",
    body: "SUV",
    year: 2023,
    price: 33950,
    mileage: "12,480 mi",
    badge: "Certified",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "2024 BMW X3 xDrive30i",
    make: "BMW",
    model: "X3",
    fuel: "Gas",
    body: "SUV",
    year: 2024,
    price: 48790,
    mileage: "4,310 mi",
    badge: "New Arrival",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "2022 Honda Civic Touring",
    make: "Honda",
    model: "Civic",
    fuel: "Gas",
    body: "Sedan",
    year: 2022,
    price: 26850,
    mileage: "18,900 mi",
    badge: "Special",
    image:
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    name: "2021 Ford Mustang GT",
    make: "Ford",
    model: "Mustang",
    fuel: "Gas",
    body: "Coupe",
    year: 2021,
    price: 41200,
    mileage: "22,100 mi",
    badge: "Price Drop",
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "2023 Hyundai Ioniq 5 SEL",
    make: "Hyundai",
    model: "Ioniq 5",
    fuel: "Electric",
    body: "SUV",
    year: 2023,
    price: 37150,
    mileage: "9,440 mi",
    badge: "Certified",
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1200&auto=format&fit=crop",
  },
];

const testimonials = [
  {
    text: "CoPilot made it easy to compare deals and buy with confidence in two days.",
    name: "Arif H.",
  },
  {
    text: "Transparent pricing, no pressure, and the pre-qualification took less than 3 minutes.",
    name: "Nabila K.",
  },
  {
    text: "I traded in my old car and got a better offer than two local dealers.",
    name: "Samiul R.",
  },
];

export default function Home() {
  const [heroQuery, setHeroQuery] = useState("");
  const [heroZip, setHeroZip] = useState("");
  const [makeFilter, setMakeFilter] = useState("all");
  const [fuelFilter, setFuelFilter] = useState("all");
  const [bodyFilter, setBodyFilter] = useState("all");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [minYear, setMinYear] = useState(2021);
  const [openFilters, setOpenFilters] = useState(false);
  const [leadStep, setLeadStep] = useState(1);
  const [leadData, setLeadData] = useState({
    fullName: "",
    email: "",
    phone: "",
    tradeVin: "",
    tradeZip: "",
  });
  const [leadErrors, setLeadErrors] = useState<Record<string, string>>({});

  const filteredCars = useMemo(() => {
    const lowered = heroQuery.trim().toLowerCase();

    return cars.filter((car) => {
      const queryMatch =
        lowered.length === 0 ||
        car.name.toLowerCase().includes(lowered) ||
        car.make.toLowerCase().includes(lowered) ||
        car.model.toLowerCase().includes(lowered);

      const makeMatch = makeFilter === "all" || car.make === makeFilter;
      const fuelMatch = fuelFilter === "all" || car.fuel === fuelFilter;
      const bodyMatch = bodyFilter === "all" || car.body === bodyFilter;
      const priceMatch = car.price <= maxPrice;
      const yearMatch = car.year >= minYear;

      return queryMatch && makeMatch && fuelMatch && bodyMatch && priceMatch && yearMatch;
    });
  }, [bodyFilter, fuelFilter, heroQuery, makeFilter, maxPrice, minYear]);

  const validatesLeadStepOne = () => {
    const errors: Record<string, string> = {};

    if (!leadData.fullName.trim()) {
      errors.fullName = "Full name is required";
    }
    if (!/^\S+@\S+\.\S+$/.test(leadData.email)) {
      errors.email = "Enter a valid email";
    }
    if (leadData.phone.trim().length < 7) {
      errors.phone = "Enter a valid phone number";
    }

    setLeadErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatesLeadStepTwo = () => {
    const errors: Record<string, string> = {};

    if (!leadData.tradeZip.trim()) {
      errors.tradeZip = "ZIP is required";
    }

    setLeadErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const updateLeadField = (field: keyof typeof leadData, value: string) => {
    setLeadData((prev) => ({ ...prev, [field]: value }));
    setLeadErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Car className="size-5 text-blue-600" aria-hidden="true" />
            <span className="text-lg font-bold tracking-tight">CoPilot Cars</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#inventory" className="transition-colors hover:text-blue-600">Shop</a>
            <a href="#tools" className="transition-colors hover:text-blue-600">Finance</a>
            <a href="#trust" className="transition-colors hover:text-blue-600">Reviews</a>
            <a href="#lead" className="transition-colors hover:text-blue-600">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              Sign In
            </Button>
            <Button size="sm" className="hidden sm:inline-flex">Get Pre-Qualified</Button>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 md:hidden"
              aria-label="Open menu"
              onClick={() => setOpenFilters(true)}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-slate-950 text-white">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1600&auto=format&fit=crop"
              alt="Premium cars parked in front of modern dealership"
              fill
              className="object-cover opacity-40"
              priority
            />
          </div>
          <div className="relative mx-auto grid w-full max-w-7xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Badge variant="secondary" className="bg-white/15 text-white">
                100% Private • No Hidden Fees
              </Badge>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                Drive with Confidence, Powered by CoPilot.
              </h1>
              <p className="max-w-xl text-base text-slate-200 sm:text-lg">
                Search nationwide inventory, compare transparent pricing, and get
                pre-qualified in minutes.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg">Start Buying</Button>
                <Button size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                  Learn More
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, ease: "easeInOut", delay: 0.08 }}
            >
            <Card className="border-white/20 bg-white/95 text-slate-900">
              <CardHeader>
                <CardTitle>Find Your Next Car</CardTitle>
                <CardDescription>Search by make, model, body style, or ZIP.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <label className="text-sm font-medium" htmlFor="hero-search">
                  Search inventory
                </label>
                <div className="flex gap-2">
                  <Input
                    id="hero-search"
                    placeholder="Model, brand, or keyword"
                    aria-label="Search inventory"
                    value={heroQuery}
                    onChange={(event) => setHeroQuery(event.target.value)}
                  />
                  <Button size="icon" aria-label="Search cars">
                    <Search className="size-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="ZIP code"
                    aria-label="ZIP code"
                    value={heroZip}
                    onChange={(event) => setHeroZip(event.target.value)}
                  />
                  <Input
                    placeholder="Max price"
                    aria-label="Maximum price"
                    value={maxPrice.toString()}
                    onChange={(event) => setMaxPrice(Number(event.target.value) || 0)}
                  />
                </div>
              </CardContent>
              <div className="flex items-center justify-between px-6 pb-6">
                <p className="text-xs text-slate-500">{filteredCars.length} instant matches found.</p>
                <Button>Shop Inventory</Button>
              </div>
            </Card>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-7xl gap-4 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            {
              icon: ShieldCheck,
              title: "No-Haggle Pricing",
              desc: "Transparent market-backed prices on every listing.",
            },
            {
              icon: DollarSign,
              title: "Fast Financing",
              desc: "Soft-check pre-qualification in under 3 minutes.",
            },
            {
              icon: Gauge,
              title: "Certified Inventory",
              desc: "Quality-checked cars with detailed history reports.",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
            <Card className="transition-transform duration-200 hover:-translate-y-1">
              <CardHeader>
                <item.icon className="size-5 text-blue-600" aria-hidden="true" />
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.desc}</CardDescription>
              </CardHeader>
            </Card>
            </motion.div>
          ))}
        </section>

        <section id="inventory" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Search & Filters</h2>
              <p className="text-sm text-slate-600">Live filters to narrow down the right match faster.</p>
            </div>
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setOpenFilters(true)}>
              <Filter className="mr-1 size-4" />
              Advanced Filters
            </Button>
          </div>
          <Card>
            <CardContent className="grid gap-3 p-4 md:grid-cols-5">
              <select
                className="h-11 rounded-md border border-slate-300 bg-white px-3 text-sm"
                value={makeFilter}
                onChange={(event) => setMakeFilter(event.target.value)}
                aria-label="Select make"
              >
                <option value="all">All Makes</option>
                {[...new Set(cars.map((car) => car.make))].map((make) => (
                  <option key={make} value={make}>{make}</option>
                ))}
              </select>
              <select
                className="h-11 rounded-md border border-slate-300 bg-white px-3 text-sm"
                value={fuelFilter}
                onChange={(event) => setFuelFilter(event.target.value)}
                aria-label="Select fuel type"
              >
                <option value="all">All Fuel Types</option>
                {[...new Set(cars.map((car) => car.fuel))].map((fuel) => (
                  <option key={fuel} value={fuel}>{fuel}</option>
                ))}
              </select>
              <select
                className="h-11 rounded-md border border-slate-300 bg-white px-3 text-sm"
                value={bodyFilter}
                onChange={(event) => setBodyFilter(event.target.value)}
                aria-label="Select body style"
              >
                <option value="all">All Body Styles</option>
                {[...new Set(cars.map((car) => car.body))].map((body) => (
                  <option key={body} value={body}>{body}</option>
                ))}
              </select>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-600" htmlFor="maxPrice">
                  Max Price: ${maxPrice.toLocaleString()}
                </label>
                <input
                  id="maxPrice"
                  type="range"
                  min={20000}
                  max={60000}
                  step={500}
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-600" htmlFor="minYear">
                  Min Year: {minYear}
                </label>
                <input
                  id="minYear"
                  type="range"
                  min={2020}
                  max={2024}
                  step={1}
                  value={minYear}
                  onChange={(event) => setMinYear(Number(event.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
            </CardContent>
          </Card>
          <p className="mt-2 text-sm text-slate-600" aria-live="polite">
            Showing {filteredCars.length} vehicles matching your filters.
          </p>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight">Featured Inventory</h2>
            <Badge variant="outline">{filteredCars.length} Results</Badge>
          </div>
          <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence>
              {filteredCars.map((car) => (
                <motion.div
                  key={car.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeInOut" }}
                >
                  <Card className="overflow-hidden transition duration-200 hover:shadow-md">
                    <div className="relative h-44 w-full">
                      <Image src={car.image} alt={car.name} fill className="object-cover" />
                    </div>
                    <CardHeader className="gap-2">
                      <div className="flex items-center gap-2">
                        <Badge className="w-fit">{car.badge}</Badge>
                        <Badge variant="outline" className="w-fit">{car.year}</Badge>
                      </div>
                      <CardTitle className="text-base leading-snug">{car.name}</CardTitle>
                      <CardDescription>{car.mileage} • {car.fuel} • {car.body}</CardDescription>
                    </CardHeader>
                    <div className="flex items-center justify-between px-6 pb-6">
                      <span className="text-lg font-extrabold text-blue-700">${car.price.toLocaleString()}</span>
                      <Button variant="secondary" size="sm">View Details</Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {filteredCars.length === 0 ? (
            <Card className="mt-4">
              <CardContent className="p-6 text-sm text-slate-600">
                No vehicles match your current filters. Try expanding price or year.
              </CardContent>
            </Card>
          ) : null}
        </section>

        <section id="trust" className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle>Trusted by Drivers Nationwide</CardTitle>
              <CardDescription>4.8/5 average rating from verified buyers.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {[
                  "As Seen on Forbes",
                  "NYT Mentioned",
                  "Trusted Dealer Network",
                ].map((logo) => (
                  <div
                    key={logo}
                    className="rounded-md border border-slate-200 bg-white px-2 py-2 text-center text-xs font-semibold text-slate-600"
                  >
                    {logo}
                  </div>
                ))}
              </div>
              {testimonials.map((item) => (
                <blockquote key={item.name} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-2 flex items-center gap-1 text-amber-500">
                    <Star className="size-4 fill-current" />
                    <Star className="size-4 fill-current" />
                    <Star className="size-4 fill-current" />
                    <Star className="size-4 fill-current" />
                    <Star className="size-4 fill-current" />
                  </div>
                  <p className="text-sm text-slate-700">“{item.text}”</p>
                  <footer className="mt-2 text-xs font-semibold text-slate-500">— {item.name}</footer>
                </blockquote>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
              <CardDescription>Simple three-step flow from discovery to delivery.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                {
                  title: "1. Search & Compare",
                  desc: "Filter nationwide inventory and compare deal quality in seconds.",
                  icon: SlidersHorizontal,
                },
                {
                  title: "2. Get Pre-Qualified",
                  desc: "Complete a private multi-step form and receive personalized rates.",
                  icon: Shield,
                },
                {
                  title: "3. Buy with Confidence",
                  desc: "Finalize your offer with transparent pricing and no hidden fees.",
                  icon: TrendingUp,
                },
              ].map((step) => (
                <div key={step.title} className="flex gap-3 rounded-lg border border-slate-200 p-3">
                  <step.icon className="mt-0.5 size-5 text-blue-600" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-slate-900">{step.title}</p>
                    <p className="text-sm text-slate-600">{step.desc}</p>
                  </div>
                </div>
              ))}
              <div className="pt-2">
                <Button variant="outline" className="w-full">See Buying Guide</Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <FinanceCalculator />
        </section>

        <section id="lead" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Card className="bg-slate-900 text-white">
            <CardHeader>
              <CardTitle className="text-2xl">Get Pre-Qualified Today</CardTitle>
              <CardDescription className="text-slate-300">
                No impact on credit score. Receive custom offers from trusted lenders.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Badge variant="secondary" className="bg-slate-800 text-slate-200">Step {leadStep} of 2</Badge>
                <span>All fields are encrypted and private.</span>
              </div>

              {leadStep === 1 ? (
                <div className="grid gap-3 md:grid-cols-3">
                  <div>
                    <Input
                      placeholder="Full name"
                      aria-label="Full name"
                      value={leadData.fullName}
                      onChange={(event) => updateLeadField("fullName", event.target.value)}
                      className="border-slate-600 bg-slate-800 text-white placeholder:text-slate-400"
                    />
                    {leadErrors.fullName ? <p className="mt-1 text-xs text-rose-300">{leadErrors.fullName}</p> : null}
                  </div>
                  <div>
                    <Input
                      placeholder="Email"
                      aria-label="Email address"
                      value={leadData.email}
                      onChange={(event) => updateLeadField("email", event.target.value)}
                      className="border-slate-600 bg-slate-800 text-white placeholder:text-slate-400"
                    />
                    {leadErrors.email ? <p className="mt-1 text-xs text-rose-300">{leadErrors.email}</p> : null}
                  </div>
                  <div>
                    <Input
                      placeholder="Phone"
                      aria-label="Phone number"
                      value={leadData.phone}
                      onChange={(event) => updateLeadField("phone", event.target.value)}
                      className="border-slate-600 bg-slate-800 text-white placeholder:text-slate-400"
                    />
                    {leadErrors.phone ? <p className="mt-1 text-xs text-rose-300">{leadErrors.phone}</p> : null}
                  </div>
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <Input
                      placeholder="Trade-in VIN (optional)"
                      aria-label="Trade in VIN"
                      value={leadData.tradeVin}
                      onChange={(event) => updateLeadField("tradeVin", event.target.value)}
                      className="border-slate-600 bg-slate-800 text-white placeholder:text-slate-400"
                    />
                  </div>
                  <div>
                    <Input
                      placeholder="ZIP code"
                      aria-label="ZIP code"
                      value={leadData.tradeZip}
                      onChange={(event) => updateLeadField("tradeZip", event.target.value)}
                      className="border-slate-600 bg-slate-800 text-white placeholder:text-slate-400"
                    />
                    {leadErrors.tradeZip ? <p className="mt-1 text-xs text-rose-300">{leadErrors.tradeZip}</p> : null}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {leadStep === 1 ? (
                  <Button
                    className="h-11 bg-blue-500 hover:bg-blue-600"
                    onClick={() => {
                      if (validatesLeadStepOne()) {
                        setLeadStep(2);
                      }
                    }}
                  >
                    Continue
                  </Button>
                ) : (
                  <>
                    <Button variant="secondary" className="h-11" onClick={() => setLeadStep(1)}>
                      Back
                    </Button>
                    <Button
                      className="h-11 bg-blue-500 hover:bg-blue-600"
                      onClick={() => {
                        if (validatesLeadStepTwo()) {
                          setLeadStep(1);
                          setLeadData({ fullName: "", email: "", phone: "", tradeVin: "", tradeZip: "" });
                          setLeadErrors({});
                        }
                      }}
                    >
                      <Sparkles className="mr-1 size-4" />
                      Submit Application
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
            <div className="px-6 pb-6 text-xs text-slate-300">
              By continuing, you agree to our Terms and Privacy Policy.
            </div>
          </Card>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="text-lg font-bold">CoPilot Cars</p>
            <p className="mt-2 text-sm text-slate-600">Shop, buy, and own your car with confidence.</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Shop</p>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              <li><a href="#inventory" className="hover:text-blue-600">Inventory</a></li>
              <li><a href="#tools" className="hover:text-blue-600">Financing</a></li>
              <li><a href="#lead" className="hover:text-blue-600">Trade-In</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Resources</p>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              <li><a href="#trust" className="hover:text-blue-600">Reviews</a></li>
              <li><a href="#lead" className="hover:text-blue-600">Support</a></li>
              <li><a href="#lead" className="hover:text-blue-600">Privacy</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Contact</p>
            <ul className="mt-2 space-y-2 text-sm text-slate-600">
              <li>Dhaka, Bangladesh</li>
              <li>+880 1XXX-XXXXXX</li>
              <li>support@copilotcars.com</li>
            </ul>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {openFilters ? (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-slate-900/40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpenFilters(false)}
            />
            <motion.aside
              role="dialog"
              aria-label="Mobile filters"
              className="fixed right-0 top-0 z-50 h-full w-[88%] max-w-sm border-l border-slate-200 bg-white p-4 md:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: "easeInOut" }}
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="font-semibold">Filters</p>
                <button
                  type="button"
                  aria-label="Close filters"
                  className="inline-flex size-9 items-center justify-center rounded-md border border-slate-200"
                  onClick={() => setOpenFilters(false)}
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="rounded-md border border-slate-200 p-3">
                  <p className="mb-2 text-sm font-medium">Make</p>
                  <select
                    className="h-10 w-full rounded-md border border-slate-300 px-2 text-sm"
                    value={makeFilter}
                    onChange={(event) => setMakeFilter(event.target.value)}
                  >
                    <option value="all">All Makes</option>
                    {[...new Set(cars.map((car) => car.make))].map((make) => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                <div className="rounded-md border border-slate-200 p-3">
                  <p className="mb-2 text-sm font-medium">Fuel Type</p>
                  <select
                    className="h-10 w-full rounded-md border border-slate-300 px-2 text-sm"
                    value={fuelFilter}
                    onChange={(event) => setFuelFilter(event.target.value)}
                  >
                    <option value="all">All Fuel Types</option>
                    {[...new Set(cars.map((car) => car.fuel))].map((fuel) => (
                      <option key={fuel} value={fuel}>{fuel}</option>
                    ))}
                  </select>
                </div>

                <div className="rounded-md border border-slate-200 p-3">
                  <p className="mb-2 text-sm font-medium">Max Price: ${maxPrice.toLocaleString()}</p>
                  <input
                    type="range"
                    min={20000}
                    max={60000}
                    step={500}
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(Number(event.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>

                <Button className="w-full" onClick={() => setOpenFilters(false)}>
                  Apply {filteredCars.length} Results
                </Button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
