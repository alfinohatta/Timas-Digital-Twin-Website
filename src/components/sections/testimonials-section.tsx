import { Card, CardContent } from "@/components/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

const testimonials = [
  {
    name: "Anya Sharma",
    title: "Project Director, Archipelago Energy",
    quote: "Timas's digital twin technology was a game-changer for our offshore platform commissioning. The hyper-realistic simulations allowed us to identify and resolve potential clashes before they became costly onsite problems. Their proactive approach saved us weeks on the project timeline.",
    avatar: "AS",
    image: "https://placehold.co/100x100.png"
  },
  {
    name: "Javier Moreno",
    title: "Operations Lead, Vulcan Petrochemicals",
    quote: "The level of detail in the 3D models provided by Timas is simply astounding. We use their digital twin for operator training, and the realism has significantly improved our team's preparedness and safety awareness. It's the closest you can get to the real thing without being there.",
    avatar: "JM",
    image: "https://placehold.co/100x100.png"
  },
  {
    name: "Kenji Tanaka",
    title: "Chief Technology Officer, Pacific Rim LNG",
    quote: "We partnered with Timas for a full EPCIC project, and their integration of digital twin technology from engineering to commissioning was seamless. The ability to monitor real-time progress and performance data through their platform gave us unparalleled transparency and control.",
    avatar: "KT",
    image: "https://placehold.co/100x100.png"
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Testimonials</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Our Clients Say</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our success is measured by the success of our partners. Here's what they have to say about their experience with Timas.
          </p>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto pt-12" opts={{ loop: true }}>
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                      <p className="text-lg font-medium">"{testimonial.quote}"</p>
                      <div className="mt-4 flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="photorealistic avatar" />
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold">{testimonial.name}</div>
                          <div className="text-sm text-muted-foreground">{testimonial.title}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}
