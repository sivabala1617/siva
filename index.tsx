import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Clock, MapPin, Phone, Tag } from "lucide-react";
import heroImg from "@/assets/hero-spread.jpg";
import { Stars } from "@/components/bits";
import { FoodCard } from "@/components/FoodCard";
import { Button } from "@/components/ui/button";
import { inr } from "@/lib/format";
import { useCatalog } from "@/lib/queries";

// The home route ships no og:image, so serve-time hosting can inject the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Spice Garden — Taste the Tradition of South India" },
      { name: "description", content: "Freshly prepared South Indian food in Trichy. Order dosa, idli, parotta and meals online, or book a table at Spice Garden." },
      { property: "og:title", content: "Spice Garden — Taste the Tradition of South India" },
      { property: "og:description", content: "Freshly prepared. Traditionally served. Made with love." },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function SectionTitle({ eyebrow, title, to, cta }: { eyebrow: string; title: string; to?: "/menu" | "/categories" | "/offers" | "/reviews"; cta?: string }) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-spice">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-semibold text-primary">{title}</h2>
      </div>
      {to && cta && (
        <Link to={to} className="hidden shrink-0 items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex">
          {cta} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

function Home() {
  const { settings, categories, items, coupons, reviews } = useCatalog();
  const popular = items.filter((i) => i.is_featured).slice(0, 8);
  const specials = items.filter((i) => i.is_todays_special && i.is_available);
  const catName = (id: string) => categories.find((c) => c.id === id)?.name;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary">
        <img src={heroImg} alt="Masala dosa, idli and vada served on a banana leaf" width={1920} height={1088} fetchPriority="high" decoding="async"
          className="absolute inset-0 -z-10 size-full object-cover object-right" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/85 to-primary/10" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:py-32 lg:py-40">
          <div className="max-w-xl animate-rise">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-spice">{settings.restaurant_name} · Trichy</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-primary-foreground sm:text-6xl">Taste the Tradition of South India</h1>
            <p className="mt-5 text-lg text-primary-foreground/85">Freshly prepared. Traditionally served. Made with love.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-full bg-spice text-spice-foreground hover:bg-spice/90"><Link to="/menu">Order Now</Link></Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-primary-foreground/60 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link to="/reservations">Book a Table</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionTitle eyebrow="Browse" title="Food categories" to="/categories" cta="All categories" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <Link key={c.id} to="/menu" search={{ category: c.slug }} className="group relative aspect-square overflow-hidden rounded-2xl shadow-card">
              {c.image_url && <img src={c.image_url} alt="" loading="lazy" decoding="async" width={400} height={400} className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />}
              <span className="absolute inset-0 bg-linear-to-t from-primary/90 via-primary/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 font-display text-xl font-semibold text-primary-foreground">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {popular.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-8">
          <SectionTitle eyebrow="Guest favourites" title="Popular dishes" to="/menu" cta="Full menu" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((i) => <FoodCard key={i.id} item={i} categoryName={catName(i.category_id)} />)}
          </div>
        </section>
      )}

      {(coupons.length > 0 || specials.length > 0) && (
        <section className="mt-16 bg-secondary/70 py-16">
          <div className="mx-auto max-w-6xl px-4">
            <SectionTitle eyebrow="Save more" title="Special offers" to="/offers" cta="All offers" />
            <div className="grid gap-4 md:grid-cols-2">
              {specials.slice(0, 1).map((s) => (
                <Link key={s.id} to="/menu/$slug" params={{ slug: s.slug }} className="flex items-center gap-4 rounded-2xl bg-primary p-5 text-primary-foreground shadow-card">
                  {s.image_url && <img src={s.image_url} alt="" loading="lazy" width={96} height={96} className="size-24 shrink-0 rounded-xl object-cover" />}
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-widest text-spice">Today's special</p>
                    <p className="mt-1 truncate font-display text-2xl font-semibold">{s.name}</p>
                    <p className="text-sm text-primary-foreground/80">{inr(s.price)}</p>
                  </div>
                </Link>
              ))}
              {coupons.slice(0, 3).map((c) => (
                <div key={c.code} className="flex items-center gap-4 rounded-2xl border-2 border-dashed border-spice/60 bg-card p-5">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-spice/15 text-spice"><Tag className="size-6" /></span>
                  <div className="min-w-0">
                    <p className="font-mono text-lg font-bold tracking-wider text-primary">{c.code}</p>
                    <p className="text-sm text-muted-foreground">{c.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <img src="/food/filter-coffee.jpg" alt="Filter coffee in a steel tumbler and davara" loading="lazy" decoding="async" width={720} height={720} className="aspect-4/3 w-full rounded-3xl object-cover shadow-card" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-spice">Our story</p>
          <h2 className="mt-2 text-3xl font-semibold text-primary">About {settings.restaurant_name}</h2>
          <p className="mt-4 text-muted-foreground">{settings.about_text}</p>
          <Button asChild variant="outline" className="mt-6 rounded-full"><Link to="/about">Read more</Link></Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <SectionTitle eyebrow="Kind words" title="What our guests say" to="/reviews" cta="All reviews" />
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No reviews yet — be the first to tell us about your meal.</p>
            <Button asChild className="mt-4 rounded-full"><Link to="/reviews">Write a review</Link></Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.slice(0, 3).map((r) => (
              <figure key={r.id} className="rounded-2xl border border-border bg-card p-6 shadow-card">
                <Stars value={r.rating} />
                <blockquote className="mt-3 line-clamp-5 text-sm">“{r.comment}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-primary">{r.customer_name}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-3xl bg-primary p-8 text-primary-foreground">
          <h2 className="text-3xl font-semibold">Visit us</h2>
          <ul className="mt-6 space-y-5 text-sm">
            <li className="flex gap-3"><Clock className="size-5 shrink-0 text-spice" /><span><span className="block font-semibold">Opening hours</span>{settings.opening_hours}</span></li>
            <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-spice" /><span><span className="block font-semibold">Address</span>{settings.address}</span></li>
            <li className="flex gap-3"><Phone className="size-5 shrink-0 text-spice" /><span><span className="block font-semibold">Phone</span><a className="hover:underline" href={`tel:${settings.phone}`}>{settings.phone}</a></span></li>
          </ul>
          <Button asChild className="mt-8 rounded-full bg-spice text-spice-foreground hover:bg-spice/90"><Link to="/contact">Contact us</Link></Button>
        </div>
        <iframe title="Map showing the restaurant location" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(settings.map_query || settings.address)}&output=embed`}
          className="h-80 w-full rounded-3xl border border-border lg:h-full" />
      </section>
    </>
  );
}
