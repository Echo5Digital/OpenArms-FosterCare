import Image from "next/image";
import { HoverPrefetchLink as Link } from "@/components/ui/hover-prefetch-link";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const programs: { title: string; body: string; button: string; href: string; image: string; alt: string }[] = [
  {
    title: "Foster Care",
    body: "Give a child a safe, stable home. Learn what foster parenting involves, how to get started, and what support you’ll receive along the way.",
    button: "Explore Foster Care",
    href: "/about-us",
    image: "/fostercare-openarms.jpg",
    alt: "A father and two children playing together with toys on the floor of a bedroom",
  },
  {
    title: "Therapeutic Foster Care",
    body: "Care for children who need additional emotional or behavioral support. Learn about the specialized training and guidance available to foster parents.",
    button: "Explore Therapeutic Foster Care",
    href: "/therapeutic-foster-care-agency",
    image: "/therapeutic-fostercare.jpg",
    alt: "A woman and a young girl smiling and talking together on a sofa",
  },
  {
    title: "Foster Parent Training & Support",
    body: "Get help preparing to foster, navigating licensing, and caring for children after placement.",
    button: "Explore Training & Support",
    href: "/foster-parent-training",
    image: "/parentstraining.jpg",
    alt: "A mother and father helping a boy with his schoolwork at the kitchen table",
  },
  {
    title: "Emergency Foster Care",
    body: "Learn about short-term placements for children who need a safe home quickly.",
    button: "Refer a Child",
    href: "/referrals",
    image: "/emergencyfostercare.jpg",
    alt: "Two women sitting close with a young girl between them, drawing together on the sofa",
  },
];

/**
 * "Foster Care Programs & Family Support": a four-card grid just under the homepage contact form,
 * each card a programme with its own photo, a line of copy and a button to its own page.
 */
export function FosterCareProgramsGrid() {
  return (
    <section className="relative overflow-hidden bg-cream-alt py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-leaf/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-leaf/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <Reveal noMobileAnimation>
          <SectionHeading
            title="Foster Care Programs & Family Support"
            align="center"
            className="mx-auto lg:max-w-3xl"
            titleClassName="font-sans text-[2rem] font-bold leading-tight tracking-tight text-pine sm:text-[2.5rem]"
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-[1.05rem] leading-relaxed text-ink/70">
            Open Arms helps Oklahoma families become foster parents and supports them through training, placement,
            and beyond. Explore our programs and see how we can help.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, i) => (
            <Reveal key={program.title} delay={i * 90} noMobileAnimation>
              <div className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_45px_-28px_rgba(15,33,27,0.35)] ring-1 ring-pine/10 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-24px_rgba(25,53,45,0.45)]">
                <div className="group relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-pine-deep/30 via-transparent to-transparent" />
                </div>

                <div className="flex grow flex-col p-6">
                  <h3 className="font-sans text-lg font-bold leading-snug text-pine">{program.title}</h3>
                  <p className="mt-2.5 grow text-[0.95rem] leading-relaxed text-ink/70">{program.body}</p>

                  <Link
                    href={program.href}
                    className="group/btn mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[rgb(217,179,101)] px-5 py-2.5 font-sans text-sm font-semibold text-pine-deep shadow-[0_10px_22px_-12px_rgba(217,179,101,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[rgb(230,195,121)] focus-visible:outline-solid focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-pine-deep"
                  >
                    {program.button}
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                    >
                      <path
                        d="M4 12h15m0 0-6-6m6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
