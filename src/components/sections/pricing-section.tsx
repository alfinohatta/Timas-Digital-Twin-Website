import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const pricingTiers = [
  {
    title: "Digital Twin Blueprint",
    price: "Custom",
    description: "Strategic planning and feasibility analysis powered by digital twin technology.",
    features: [
      "In-Depth Project Assessment",
      "Advanced Feasibility & FEED Studies",
      "Interactive 3D Conceptual Modeling",
      "Executive Strategic Advisory",
    ],
    buttonText: "Request a Blueprint",
  },
  {
    title: "Modular EPC",
    price: "Per-Project",
    description: "Targeted, project-based execution with seamless digital twin integration.",
    features: [
      "Full E, P, or C Module Delivery",
      "Dedicated High-Performance Team",
      "Live Digital Twin Integration",
      "Ironclad Performance Guarantees",
    ],
    buttonText: "Get a Custom Quote",
    popular: true,
  },
  {
    title: "Holistic EPCIC Partnership",
    price: "Long-Term",
    description: "A comprehensive, end-to-end partnership for total project lifecycle management.",
    features: [
      "Turnkey EPCIC Project Lifecycle",
      "24/7 Digital Twin Operational Control",
      "Proactive Long-Term Maintenance",
      "Dedicated Strategic Partnership Manager",
    ],
    buttonText: "Forge a Partnership",
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pricing</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Tailored Engagement Models</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We offer bespoke pricing and partnership models, precision-engineered to align with the unique financial and operational needs of your project.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.title} className={`flex flex-col ${tier.popular ? 'border-primary shadow-lg' : ''}`}>
              <CardHeader>
                {tier.popular && <div className="text-sm font-semibold text-primary">Most Popular</div>}
                <CardTitle className="font-headline">{tier.title}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="text-4xl font-bold mb-4">{tier.price}</div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.popular ? "default" : "outline"}>
                  {tier.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
