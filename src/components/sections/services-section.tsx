import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Wrench, Ship, Factory, ClipboardCheck, Construction, Anchor } from "lucide-react"

const services = [
  {
    icon: <Wrench className="h-8 w-8 text-primary" />,
    title: "Engineering",
    description: "Comprehensive engineering solutions from conceptual design to detailed engineering, utilizing cutting-edge 3D modeling and simulation.",
  },
  {
    icon: <ClipboardCheck className="h-8 w-8 text-primary" />,
    title: "Procurement",
    description: "Global procurement network ensuring timely delivery of high-quality materials and equipment for onshore and offshore projects.",
  },
  {
    icon: <Construction className="h-8 w-8 text-primary" />,
    title: "Construction",
    description: "Expert construction services for complex structures, pipelines, and facilities, with a steadfast commitment to safety and quality.",
  },
  {
    icon: <Factory className="h-8 w-8 text-primary" />,
    title: "Fabrication",
    description: "State-of-the-art fabrication yards producing top-tier mechanical equipment and structures with precision and efficiency.",
  },
  {
    icon: <Anchor className="h-8 w-8 text-primary" />,
    title: "Installation",
    description: "Specialized teams for seamless installation of offshore and onshore equipment, ensuring operational readiness from day one.",
  },
  {
    icon: <Ship className="h-8 w-8 text-primary" />,
    title: "Commissioning",
    description: "Full commissioning services to guarantee that all systems and components are designed, installed, tested, and operated as intended.",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Comprehensive EPCIC Solutions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We provide end-to-end services, leveraging our digital twin technology to enhance every phase of your project.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 hover:shadow-lg transition-shadow">
              <CardHeader>
                {service.icon}
                <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardDescription>{service.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
