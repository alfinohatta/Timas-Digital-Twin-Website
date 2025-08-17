import Image from "next/image"

const partners = [
  { name: "Partner One", logo: "https://placehold.co/150x60.png", hint: "photorealistic logo" },
  { name: "Partner Two", logo: "https://placehold.co/150x60.png", hint: "photorealistic logo" },
  { name: "Partner Three", logo: "https://placehold.co/150x60.png", hint: "photorealistic logo" },
  { name: "Partner Four", logo: "https://placehold.co/150x60.png", hint: "photorealistic logo" },
  { name: "Partner Five", logo: "https://placehold.co/150x60.png", hint: "photorealistic logo" },
]

export default function PartnersSection() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Trusted by Industry Leaders</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We collaborate with a network of global partners to deliver excellence and innovation in every project.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={150}
                height={60}
                data-ai-hint={partner.hint}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
