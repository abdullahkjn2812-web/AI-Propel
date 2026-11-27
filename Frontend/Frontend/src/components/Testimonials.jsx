import TestimonialCard from "./TestimonialCard";
const testimonialsData = [
  {
    quote:
      '"AI Propel cut our prior art search time from weeks to just minutes. The literature review feature is a game-changer for identifying where to focus our research efforts."',
    name: "SALMAN ARSAHD",
    title: "Lead Researcher In Apple",
    imgSrc: "https://placehold.co/48x48/E9D5FF/4C1D95?text=EV",
    gradient: "from-indigo-50 to-purple-50",
    iconColor: "text-indigo-100",
  },
  {
    quote:
      '"As a patent attorney, efficiency and accuracy are everything. AI Propel\'s drafting tool provides an incredible starting point for claims, significantly speeding up my workflow."',
    name: "Abdullah Aslam",
    title: "IP Officer Google",
    imgSrc: "https://placehold.co/48x48/D1FAE5/065F46?text=MT",
    gradient: "from-green-50 to-cyan-50",
    iconColor: "text-green-100",
  },
  {
    quote:
      '"Before AI Propel, I had no idea how to even begin the patent process. The chatbot guided me through everything, and I successfully validated my first invention!"',
    name: "Abubakar Sufyan",
    title: "Solo Inventor & Entrepreneur",
    imgSrc: "https://placehold.co/48x48/FEF3C7/92400E?text=JS",
    gradient: "from-amber-50 to-orange-50",
    iconColor: "text-amber-100",
  },
];

const Testimonials = () => (
  <section id="use-cases" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base font-semibold text-indigo-600 uppercase tracking-wider">
          Testimonials
        </h2>
        <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Trusted by Innovators Everywhere
        </p>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-500">
          From solo inventors to enterprise R&D teams, AI Propel is the go-to
          platform for IP creation.
        </p>
      </div>
      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {testimonialsData.map((testimonial, index) => (
          <TestimonialCard key={index} {...testimonial} />
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
