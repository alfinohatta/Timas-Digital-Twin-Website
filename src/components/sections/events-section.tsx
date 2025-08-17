import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Calendar, MapPin } from "lucide-react"

const events = [
  {
    title: "Digital Twin Showcase: Oil & Gas",
    date: "October 26, 2024",
    location: "Jakarta Convention Center",
    description: "An exclusive deep-dive into our digital twin platform, featuring live simulations of complex offshore operations and predictive maintenance scenarios.",
  },
  {
    title: "Global Energy Summit: Future of EPCIC",
    date: "November 15, 2024",
    location: "Kuala Lumpur, Malaysia",
    description: "Our CEO will be a keynote speaker, discussing how hyper-realistic 3D visualization is revolutionizing project execution and asset management.",
  },
  {
    title: "Innovation & Recruitment Open House",
    date: "December 05, 2024",
    location: "Timas Headquarters, Jakarta",
    description: "A unique opportunity for professionals and graduates to tour our facilities, meet our lead engineers, and explore a future with Timas.",
  },
]

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Events</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Join Us at Our Next Event</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Stay connected and meet our team at industry-leading conferences and company events.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{event.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{event.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
