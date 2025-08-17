import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section id="home" className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary">
                Timas: Engineering the Future
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Experience the next dimension of EPCIC solutions with our Digital Twin technology. We bring precision, innovation, and over three decades of expertise to every project.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <a href="#services">Explore Our Services</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
          <Image
            src="https://placehold.co/600x600.png"
            alt="3D Character"
            width={600}
            height={600}
            data-ai-hint="photorealistic detailed lighting"
            className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
          />
        </div>
      </div>
    </section>
  )
}
