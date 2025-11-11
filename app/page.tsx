"use client";
import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Coffee,
  Camera,
  Sparkles,
  Music2,
  Palette,
  HeartHandshake,
  Instagram,
  MapPin,
  Phone,
  Mail,
  Clock,
  Upload,
  Users,
  TicketPercent,
  Star,
  
  Award,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// Single-file React website for "𝕮𝖍𝖆𝖎𝕱𝖗𝖆𝖒𝖊" (Kozhikode)
// - Tailwind CSS expected
// - shadcn/ui components and lucide-react icons
// - Framer Motion for subtle animations
// - All forms are front-end only placeholders; wire up to your backend later.

/* Brand Palette & Typography
   Deep Amber: #9A5B13
   Paper Cream: #FDF8EF
   Heritage Brown: #4A3426
   Fonts: Playfair Display (headings), Inter (body)
*/
export default function Home() {
  const [year, setYear] = useState<number | null>(null);
useEffect(() => {
  setYear(new Date().getFullYear());
}, []);

  const [uploadOpen, setUploadOpen] = useState(false);
  const [billCode, setBillCode] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  // --- Lightweight runtime tests (act as smoke tests in dev) ---
  useEffect(() => {
    try {
      console.assert(Array.isArray(menu) && menu.length >= 4, "Menu should have at least 4 items");
      console.assert(Array.isArray(snacks) && snacks.length >= 3, "Snacks should have at least 3 items");
      console.assert(Array.isArray(tiers) && tiers.length >= 3, "Tiers should have at least 3 items");
      console.assert(Array.isArray(events) && events.length >= 3, "Events should have at least 3 items");
    } catch (e) {
      // no-op in prod
    }
  }, []);

  const menu = useMemo(
    () => [
      { name: "Masala Chai", price: 50, desc: "Bold Assam base, house masala, jaggery note.", tag: "Classic" },
      { name: "Ginger Lemon Honey", price: 60, desc: "Zesty, soothing, perfect pick‑me‑up.", tag: "Light" },
      { name: "Rose Cardamom", price: 70, desc: "Floral, fragrant, softly sweet.", tag: "Signature" },
      { name: "Butterfly Pea Tea", price: 80, desc: "Indigo brew that shifts with citrus.", tag: "Visual" },
    ],
    []
  );

  const snacks = useMemo(
    () => [
      { name: "Chai Toast Roll", price: 70, desc: "Spiced, toasty swirl made for dunking.", tag: "USP" },
      { name: "Portrait Puff", price: 75, desc: "Flaky, playful shape; savory or sweet.", tag: "USP" },
      { name: "Mini Choco Samosas", price: 80, desc: "Crisp shells with molten cocoa.", tag: "USP" },
    ],
    []
  );

  const tiers = [
    { name: "Everyday Solo", price: 120, includes: ["Any chai", "Any one snack", "Wi‑Fi on request"], note: "Avg. spend target" },
    { name: "Duo Chai Date", price: 220, includes: ["2 classic teas", "1 signature snack", "Cozy corner seating"], note: "Best value" },
    { name: "Unplugged Night", price: 299, includes: ["Entry + reserved seating", "Any tea", "Portrait contest entry"], note: "Event pass" },
  ];

  const events = [
    { title: "Unplugged Sundays", icon: <Music2 className="h-5 w-5" />, desc: "Live acoustic & open mics every Sunday evening.", detail: "Sign-up starts 5pm; sets 6–8pm." },
    { title: "Tea Faces Chai Portrait Contest", icon: <Camera className="h-5 w-5" />, desc: "One winner every fortnight gets a hand‑drawn portrait.", detail: "Upload your photo with bill code." },
    { title: "Sketch & Sip", icon: <Palette className="h-5 w-5" />, desc: "Monthly art jam with prompts and gentle guidance.", detail: "Limited seats; watch IG for dates." },
  ];

  function fakeUpload() {
    if (!billCode.trim() || !file) {
      setMsg("Please add your bill code and select a photo.");
      return;
    }
    // This is a demo only.
    setTimeout(() => {
      setMsg("Thanks! Your portrait submission was recorded. Winner announced every 2 weeks on Instagram.");
      setBillCode("");
      setFile(null);
      setUploadOpen(false);
    }, 600);
  }

  const sectionClass = "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-amber-200/60 selection:text-neutral-900 font-sans">
      <div aria-hidden className="pointer-events-none fixed inset-0" />
      {/* NAV */}
      

      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-[rgba(250,245,235,0.8)] border-b border-stone-300 shadow-[inset_0_-1px_0_rgba(120,53,15,0.08)]">
        <nav className={`${sectionClass} flex h-16 items-center justify-between`}>
          <a href="#top" className="flex items-center gap-3 font-semibold tracking-tight font-serif">
              

<Image
  src="/logo transparent.png"
  alt="ChaiFrame logo"
  width={40}
  height={40}
  className="h-10 w-10 rounded-full border" />
              <div className="leading-tight">
                <span className="font-serif text-lg">𝕮𝖍𝖆𝖎𝕱𝖗𝖆𝖒𝖊</span>
                <p className="text-[11px] text-neutral-600">Tea • Portraits • Music</p>
              </div>
            </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-neutral-700">
            <a href="#menu" className="hover:text-amber-700">Menu</a>
            <a href="#events" className="hover:text-amber-700">Events</a>
            <a href="#contest" className="hover:text-amber-700">Chai Portrait Contest</a>
            <a href="#visit" className="hover:text-amber-700">Visit</a>
            <a href="#contact" className="hover:text-amber-700">Contact</a>
          </div>
          <div className="flex items-center gap-2">
            <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-2xl bg-amber-800 hover:bg-amber-900 text-amber-50">Upload Photo</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Enter contest: Tea Faces</DialogTitle>
                </DialogHeader>
                <div className="grid gap-3 py-3">
                  <Label htmlFor="bill">Bill code</Label>
                  <Input id="bill" placeholder="e.g., TPC‑A1217" value={billCode} onChange={(e) => setBillCode(e.target.value)} />
                  <Label htmlFor="file">Your photo</Label>
                  <Input id="file" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                  <Button onClick={fakeUpload} className="mt-1 flex gap-2">
                    <Upload className="h-4 w-4" />
                    <span>Submit</span>
                  </Button>
                  {msg && <p className="text-sm text-green-700">{msg}</p>}
                  <p className="text-xs text-neutral-500">We only use the photo to draw a portrait if you win. By uploading, you confirm you own the rights to the photo.</p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        {/* Handmade stamp */}
        
        <div aria-hidden className="pointer-events-none absolute inset-0" />

        {/* New centered showcase hero */}
        <div className={`${sectionClass} py-20 text-center`}> 
          <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <div className="inline-flex items-center gap-2 text-xs tracking-wide uppercase text-amber-900/80 bg-white border border-amber-900/10 rounded-full px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-700"/> Hand‑crafted chai · Vintage ambience
            </div>
            <h1 className="mt-4 font-serif text-5xl md:text-6xl leading-tight">Sip. Smile. Be Remembered.</h1>
            <p className="mt-4 max-w-2xl mx-auto text-neutral-700">A vintage tea room where every cup comes with a chance to become a portrait. Upload your photo using your bill number and join our fortnightly portrait draw.</p>
            {/* Brand artwork */}
            <figure className="mt-6 flex justify-center">
              <img 
              src="/logo transparent.png"
     alt="ChaiFrame logo"
     className="w-64 md:w-80 rounded-lg border border-neutral-200 shadow-sm"
/>

              
            </figure>
            <div className="mt-6 flex justify-center gap-3">
              <a href="#menu"><Button className="rounded-2xl bg-amber-800 hover:bg-amber-900 text-amber-50"><Coffee className="h-4 w-4 mr-2"/> Explore Menu</Button></a>
              <Button variant="outline" className="rounded-2xl border-amber-900/30 text-amber-900 hover:bg-amber-50" onClick={() => setUploadOpen(true)}>
                <Camera className="h-4 w-4 mr-2"/> Enter Chai Portraits
              </Button>
            </div>
          </motion.div>

          {/* Trust strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-xs text-stone-600">
            <Badge variant="outline" className="rounded-full">Open daily 10am–9pm</Badge>
            <Badge variant="outline" className="rounded-full">Avg. bill ~ ₹80</Badge>
            <Badge variant="outline" className="rounded-full">Unplugged Sundays 6–8pm</Badge>
          </div>
        </div>

        {/* Marquee strip */}
        <Marquee items={["Masala Chai", "Rose Cardamom", "Chai Toast Roll", "Mini Choco Samosas", "Sketch & Sip", "Tea Faces"]} />

        {/* Showcase gallery */}
        <div className={`${sectionClass} py-12`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <GalleryItem img="https://images.unsplash.com/photo-1517705008128-361805f42e86?q=80&w=1200&auto=format&fit=crop" caption="Masala moments" />
            <GalleryItem img="https://images.unsplash.com/photo-1521017432531-fbd92d0fac3a?q=80&w=1200&auto=format&fit=crop" caption="Warm corners" />
            <GalleryItem img="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop" caption="Chai Faces" />
            <GalleryItem img="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop" caption="Signature snacks" />
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-16 border-t bg-white">
        <div className={`${sectionClass}`}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight font-serif">Menu</h2>
              <p className="text-neutral-600">Premium yet accessible. Brewed fresh, plated warm.</p>
            </div>
            <Badge variant="outline" className="rounded-full">Avg. spend ~ ₹80</Badge>
          </div>

          <Tabs defaultValue="tea" className="mt-8">
            <TabsList>
              <TabsTrigger value="tea">Teas</TabsTrigger>
              <TabsTrigger value="snacks">Snacks</TabsTrigger>
              <TabsTrigger value="combos">Combos</TabsTrigger>
            </TabsList>

            <TabsContent value="tea" className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {menu.map((item) => (
                <Card key={item.name} className="rounded-2xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between">
                      {item.name}
                      <span className="text-amber-700 font-semibold">₹{item.price}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-sm text-neutral-600">
                    <p>{item.desc}</p>
                    <div className="mt-3">
                      <Badge className="bg-amber-600">{item.tag}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="snacks" className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {snacks.map((item) => (
                <Card key={item.name} className="rounded-2xl">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between">
                      {item.name}
                      <span className="text-amber-700 font-semibold">₹{item.price}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 text-sm text-neutral-600">
                    <p>{item.desc}</p>
                    <div className="mt-3">
                      <Badge className="bg-amber-600">{item.tag}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="combos" className="mt-6 grid md:grid-cols-3 gap-4">
              {tiers.map((t) => (
                <Card key={t.name} className="rounded-2xl border-amber-100">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{t.name}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="rounded-full">{t.note}</Badge>
                        <span className="text-amber-700 font-semibold">₹{t.price}</span>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-neutral-700 space-y-2">
                    {t.includes.map((i) => (
                      <div key={i} className="flex gap-2 items-center">
                        <Star className="h-4 w-4" />
                        <span>{i}</span>
                      </div>
                    ))}
                    <Button variant="outline" className="mt-2 rounded-2xl">Choose</Button>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="py-16 bg-white border-t">
        <div className={sectionClass}>
          <h2 className="text-3xl font-semibold tracking-tight font-serif">Events & Experiences</h2>
          <p className="text-neutral-600">Curated moments that keep the community coming back.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {events.map((ev) => (
              <Card key={ev.title} className="rounded-2xl">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800">{ev.icon}</span>
                    {ev.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 text-sm text-neutral-700">
                  <p>{ev.desc}</p>
                  <p className="mt-2 text-neutral-500">{ev.detail}</p>
                  <div className="mt-4 flex gap-3">
                    {ev.title.includes("Unplugged") && (
                      <Button className="rounded-2xl">
                        <TicketPercent className="h-4 w-4 mr-1" />
                        <span>Reserve</span>
                      </Button>
                    )}
                    {ev.title.includes("Portrait") && (
                      <Button className="rounded-2xl" onClick={() => setUploadOpen(true)}>
                        <Upload className="h-4 w-4 mr-1" />
                        <span>Enter now</span>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PORTRAIT CONTEST */}
      <section id="contest" className="py-16 bg-white border-t">
        <div className={sectionClass}>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight flex items-center gap-2">
                <Award className="h-7 w-7 text-amber-700" /> Tea Faces: Chai Portrait Contest
              </h2>
              <p className="mt-3 text-neutral-700 max-w-prose">
                Every two weeks we pick one guest to receive a hand‑drawn portrait, gifted in a keepsake box. Upload your photo with your bill code to enter the draw.
              </p>
              <ul className="mt-4 text-sm space-y-2 text-neutral-700">
                <li>• One entry per bill code. Valid for 14 days from purchase.</li>
                <li>• Winners announced on Instagram and contacted by phone/email.</li>
                <li>• Photos are deleted after the draw unless you win.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button className="rounded-2xl" onClick={() => setUploadOpen(true)}>
                  <Upload className="h-4 w-4 mr-2" />
                  <span>Upload your entry</span>
                </Button>
                <a href="#faq" className="inline-flex items-center text-amber-700 hover:underline text-sm">
                  How it works <ArrowRight className="h-4 w-4 ml-1" />
                </a>
              </div>
            </div>
            <div>
              <div className="aspect-[4/3] rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-700 p-2 shadow-xl">
                <div className="h-full w-full rounded-2xl bg-[url('https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center flex items-end grayscale-[20%] sepia-[15%]">
                  <div className="w-full p-4 md:p-6 bg-gradient-to-t from-black/70 to-transparent rounded-2xl text-white">
                    <p className="text-sm opacity-90">Recent winner</p>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold">Chai Face of the Fortnight</h3>
                      <Badge className="bg-amber-600">#CFWinners</Badge>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-500 mt-2">Photo demo via Unsplash placeholder.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section id="visit" className="py-16 bg-white border-t">
        <div className={sectionClass}>
          <h2 className="text-3xl font-semibold tracking-tight font-serif">Visit Us</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>Hours</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700 text-sm space-y-1">
                <p>Mon–Sun: 10:00 AM – 9:00 PM</p>
                <p>Unplugged Sundays: 6:00 PM – 8:00 PM</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700 text-sm space-y-1">
                <p>Kozhikode</p>
                <p>Shortlist: koyilandy</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>Perks</CardTitle>
              </CardHeader>
              <CardContent className="text-neutral-700 text-sm space-y-1">
                <p>Artist-friendly space</p>
                <p>Premium yet accessible pricing</p>
                <p>Charging spots on request</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 rounded-3xl overflow-hidden border bg-white">
            <div className="aspect-[16/9] w-full bg-[url('https://images.unsplash.com/photo-1521017432531-fbd92d0fac3a?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center grayscale-[20%] sepia-[15%]" role="img" aria-label="Map placeholder" />
            <div className="p-4 text-sm text-neutral-600">Exact address coming soon. We’ll update maps after lease signing.</div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-16 bg-white border-t">
        <div className={sectionClass}>
          <div className="grid lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight font-serif">Say hello</h2>
              <p className="text-neutral-700 mt-2">Bookings, collabs, and event slots. We love hearing from local artists and colleges.</p>
              <form className="mt-6 grid gap-3" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-1">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="email">abhiramardent@gmail.com</Label>
                  <Input id="email" type="email" placeholder="you@example.com" />
                </div>
                <div className="grid gap-1">
                  <Label htmlFor="msg">Message</Label>
                  <Textarea id="msg" placeholder="Tell us about your idea or booking request" />
                </div>
                <Button className="rounded-2xl" type="submit">Send</Button>
                <p className="text-xs text-neutral-500">This form is a demo. Connect it to email or a database later.</p>
              </form>
            </div>
            <div className="grid gap-4 content-start">
              <Card className="rounded-2xl bg-white border-neutral-200">
                <CardContent className="p-4 text-sm text-neutral-700">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>+91 8156991518</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Mail className="h-4 w-4" />
                    <span>hello@chaiframe.in</span>
                  </div>
                  <a className="flex items-center gap-2 mt-2 text-amber-700" href="#">
                    <Instagram className="h-4 w-4" /> @chaiframe
                  </a>
                </CardContent>
              </Card>
              <Card className="rounded-2xl bg-white border-neutral-200">
                <CardHeader>
                  <CardTitle>Partnerships</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-neutral-700 space-y-2">
                  <p>Art colleges, bookstores, photo clubs — let’s co-host micro-events and workshops.</p>
                  <Button variant="outline" className="rounded-2xl border-amber-900/30 text-amber-900 hover:bg-amber-50">Propose an idea</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 bg-white border-t">
        <div className={sectionClass}>
          <h2 className="text-3xl font-semibold tracking-tight font-serif">FAQs</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-4 text-sm text-neutral-800">
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>How do I enter the chai portrait contest?</CardTitle>
              </CardHeader>
              <CardContent>
                Order at the counter, keep your bill, then upload your photo using the bill code via the <span className="text-amber-700">Upload Photo</span> button above.
              </CardContent>
            </Card>
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>When are winners announced?</CardTitle>
              </CardHeader>
              <CardContent>Every 2 weeks on Sunday evening on Instagram. We also reach out directly by phone/email.</CardContent>
            </Card>
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>Do you allow performers?</CardTitle>
              </CardHeader>
              <CardContent>Yes. Sign up from 5pm on Unplugged Sundays. Acoustic-friendly, short sets, original or covers welcome.</CardContent>
            </Card>
            <Card className="rounded-2xl bg-white border-neutral-200">
              <CardHeader>
                <CardTitle>Wi‑Fi and sockets?</CardTitle>
              </CardHeader>
              <CardContent>We’re community-first and invite conversations; limited Wi‑Fi/sockets are available on request.</CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t bg-white">
        <div className={`${sectionClass} py-10 grid md:grid-cols-3 gap-6 text-sm text-neutral-600`}>
          <div>
            <div className="flex items-center gap-2 font-semibold text-neutral-900">
              <Coffee className="h-5 w-5" /> 𝕮𝖍𝖆𝖎𝕱𝖗𝖆𝖒𝖊
            </div>
            <p className="mt-2 max-w-xs">A tea house for art lovers. Vintage warmth, real connections, and the perfect cup.</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-2">
              <p className="font-medium text-neutral-900">Explore</p>
              <Links links={[["Menu", "#menu"], ["Events", "#events"], ["Contest", "#contest"], ["Visit", "#visit"], ["Contact", "#contact"]]} />
            </div>
            <div className="space-y-2">
              <p className="font-medium text-neutral-900">Legal</p>
              <Links links={[["Privacy", "#"], ["Terms", "#"], ["Licenses", "#"]]} />
            </div>
          </div>
          <div className="md:text-right">
            <p>© {year} 𝕮𝖍𝖆𝖎𝕱𝖗𝖆𝖒𝖊</p>
            <p className="text-xs">Designed with ♥ in KOZHIKODE.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Links({ links }: { links: [string, string][] }) {
  return (
    <ul className="space-y-1">
      {links.map(([label, href]) => (
        <li key={label}>
          <a className="hover:text-amber-700" href={href}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function StatCard({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="flex items-center justify-between text-sm text-neutral-700">
        <span className="flex items-center gap-2">{icon} {label}</span>
      </div>
      <p className="mt-2 text-lg font-semibold text-neutral-900 font-serif">{value}</p>
    </div>
  );
}

function DashTile({ title, desc, href, icon }: { title: string; desc: string; href: string; icon: React.ReactNode }) {
  return (
    <a href={href} className="group rounded-2xl border border-neutral-200 bg-white p-4 block hover:bg-[#f3e9d9] transition-colors">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-xl bg-amber-100 text-amber-800 grid place-items-center">{icon}</div>
        <div>
          <p className="font-serif font-medium">{title}</p>
          <p className="text-xs text-stone-600">{desc}</p>
        </div>
      </div>
    </a>
  );
}

function Marquee({ items }: { items: string[] }) {
  return (
    <div className="relative border-y border-amber-900/10 bg-white">
      <div className="whitespace-nowrap overflow-hidden">
        <div className="animate-[marquee_20s_linear_infinite] py-3 text-sm text-amber-900/80">
          {items.concat(items).map((t, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-700"/>{t}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

function GalleryItem({ img, caption }: { img: string; caption: string }) {
  return (
    <figure className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 bg-white">
      <img src={img} alt={caption} className="h-full w-full object-cover object-center grayscale-[15%] sepia-[10%] group-hover:scale-[1.03] transition-transform"/>
      <figcaption className="absolute bottom-2 left-2 text-[11px] font-medium px-2 py-1 rounded-full bg-white/80 border border-amber-900/10 text-amber-900/80">{caption}</figcaption>
    </figure>
  );
}
