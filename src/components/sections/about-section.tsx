import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">About Us</div>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Pioneering EPCIC Excellence Since 1989</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Founded in 1989 as a fabricator and erector of mechanical equipment, Timas has transformed into one of Indonesia's leading onshore & offshore EPCIC contractors. With decades of experience, we deliver promising outcomes and stay a step ahead of competitors.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Supported by more than 1000 professionals, we are capable of overcoming any challenge, obstacle, and limitation in the EPCIC industry. We continuously challenge ourselves to maintain our prominent position among major EPCIC companies.
            </p>
          </div>
           <Image
            src="https://placehold.co/600x400.png"
            alt="Timas Team"
            width={600}
            height={400}
            data-ai-hint="photorealistic detailed lighting"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
          />
        </div>
      </div>
    </section>
  )
}
