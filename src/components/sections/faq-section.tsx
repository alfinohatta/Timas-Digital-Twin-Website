import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const staticFaqs = [
  {
    question: "What is Timas's core expertise in the EPCIC sector?",
    answer: "Our core expertise lies in handling complex, large-scale onshore and offshore projects, particularly in the oil and gas sector. We specialize in integrating hyper-realistic digital twin technology throughout the project lifecycle, from initial engineering and design to installation and commissioning, ensuring unparalleled precision and efficiency.",
  },
  {
    question: "How does the Digital Twin technology benefit my project?",
    answer: "The Digital Twin provides a dynamic, real-time virtual replica of your physical asset. This allows for advanced simulation, predictive maintenance, and operational optimization. It helps in identifying potential issues, training personnel in a safe environment, and making data-driven decisions, ultimately reducing risks, cutting costs, and improving project outcomes.",
  },
  {
    question: "Can Timas handle projects outside of Indonesia?",
    answer: "Yes. While we are a leading contractor in Indonesia, we have a global reach and the capabilities to manage and execute EPCIC projects internationally. Our network of global partners and our team of over 1000 professionals enable us to overcome logistical and technical challenges anywhere in the world.",
  },
  {
    question: "What is your approach to safety and quality assurance?",
    answer: "Safety and quality are paramount at Timas. We adhere to the highest international standards and implement a rigorous quality management system across all operations. Our use of digital twin technology further enhances safety by allowing us to simulate hazardous scenarios and refine procedures in a risk-free virtual environment before on-site execution.",
  },
  {
    question: "How can I start a conversation about a potential project?",
    answer: "The best way to start is by contacting us through the form on our 'Contact' page or by requesting a 'Digital Twin Blueprint' from our 'Pricing' section. This initial consultation allows us to understand your specific needs and propose a tailored solution that aligns with your project's goals.",
  },
]

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Frequently Asked Questions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions? We have answers.
          </p>
        </div>
        <div className="mx-auto max-w-3xl w-full pt-12">
          <div>
             <h3 className="font-headline text-2xl font-semibold mb-4 text-center">Common Questions</h3>
            <Accordion type="single" collapsible className="w-full">
              {staticFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
