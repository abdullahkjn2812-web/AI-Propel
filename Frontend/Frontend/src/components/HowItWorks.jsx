
const stepsData = [
  { id: 1, title: "Submit & Refine Your Idea", description: "Start by describing your concept. Our AI chatbot will help you flesh out the details, clarify your vision, and prepare it for validation." },
  { id: 2, title: "Validate Originality Instantly", description: "AI Propel automatically scans millions of existing patents and research papers to provide a comprehensive originality report in seconds." },
  { id: 3, title: "Draft & Secure Your Patent", description: "Once your idea is validated, use our tools to generate a high-quality patent draft. Streamline the final step to protecting your intellectual property." }
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 bg-slate-50">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="text-base font-semibold text-indigo-600 uppercase tracking-wider">How It Works</h2>
        <p className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Your Path to Innovation, Simplified</p>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-500">A simple, three-step process to take your idea from a spark to a secured asset.</p>
      </div>
      <div className="mt-20">
        {stepsData.map((step, index) => (
          <div key={step.id} className={`relative pl-20 ${index === stepsData.length - 1 ? '' : 'pb-12'} step-card`}>
            {index < stepsData.length - 1 && <div className="step-connector"></div>}
            <div className="absolute left-0 top-0 flex items-center justify-center w-16 h-16 rounded-full border-2 border-indigo-200 bg-white z-10">
              <span className="text-2xl font-bold text-indigo-600">{step.id}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-slate-600">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorks;