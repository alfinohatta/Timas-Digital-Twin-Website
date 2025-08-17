import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Offshore Platform Alpha",
    category: "Offshore EPCIC",
    image: "https://placehold.co/600x400.png",
    hint: "photorealistic oil rig"
  },
  {
    title: "Java Onshore Gas Facility",
    category: "Onshore Construction",
    image: "https://placehold.co/600x400.png",
    hint: "photorealistic gas facility"
  },
  {
    title: "Subsea Pipeline Network",
    category: "Subsea Installation",
    image: "https://placehold.co/600x400.png",
    hint: "photorealistic underwater pipeline"
  },
    {
    title: "Kalimantan Refinery Module",
    category: "Fabrication",
    image: "https://placehold.co/600x400.png",
    hint: "photorealistic refinery module"
  },
  {
    title: "Sumatra Power Plant",
    category: "Onshore EPCIC",
    image: "https://placehold.co/600x400.png",
    hint: "photorealistic power plant"
  },
  {
    title: "Floating Production Unit",
    category: "Offshore Conversion",
    image: "https://placehold.co/600x400.png",
    hint: "photorealistic FPSO ship"
  },
]

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Project Collections</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Landmark Projects</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Explore a selection of our successfully delivered projects that showcase our capabilities and commitment to excellence.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  data-ai-hint={project.hint}
                  className="w-full h-auto object-cover"
                />
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Badge variant="secondary">{project.category}</Badge>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
