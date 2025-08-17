import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Briefcase, MapPin, ArrowRight } from "lucide-react"

const jobOpenings = [
  {
    title: "Lead Mechanical Systems Engineer",
    department: "Engineering",
    location: "Jakarta, Indonesia",
    description: "Architect the mechanical heart of our next-generation offshore platforms and onshore facilities, driving innovation from concept to completion."
  },
  {
    title: "Digital Twin Integration Manager",
    department: "Project Management",
    location: "Offshore Assignment",
    description: "Spearhead the integration of our hyper-realistic digital twins on complex offshore projects, ensuring seamless data flow and operational excellence."
  },
  {
    title: "Hyper-Realistic 3D Environment Artist",
    department: "Digital Innovation",
    location: "Jakarta, Indonesia",
    description: "Create breathtakingly realistic 3D environments and assets for our digital twin simulations, blurring the lines between virtual and reality."
  },
]

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Careers</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Engineer Reality's Next Chapter</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            At Timas, we don't just build projects; we build the future. We are a team of pioneers and creators revolutionizing the EPCIC industry with digital twin technology. If you're driven by innovation, we invite you to join us.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{job.title}</CardTitle>
                <CardDescription className="flex items-center gap-4 pt-2 text-sm">
                   <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.department}</span>
                   <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{job.description}</p>
              </CardContent>
              <CardFooter>
                 <Button variant="link" className="p-0 h-auto">
                    Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center mt-16 space-y-4">
            <h3 className="font-headline text-2xl font-semibold">Ready to Build the Future?</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
                These are just a few of the exciting roles we have available. We are always looking for passionate and talented individuals to join our team. If you are ready to make an impact and shape the future of the EPCIC industry, we encourage you to explore all of our open positions.
            </p>
            <Button size="lg">View All Open Positions</Button>
        </div>
      </div>
    </section>
  )
}
