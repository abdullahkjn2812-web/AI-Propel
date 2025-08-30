const Hero = () => (
  <header className="bg-slate-50 relative overflow-hidden">
    <div className="hero-glow"></div>
    <div className="max-w-7xl mx-auto pt-24 pb-16 px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl md:text-6xl animate-fade-in">
        Propel Your Ideas from Concept to Patent with AI
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 animate-fade-in delay-1">
        AI Propel is an advanced platform that streamlines intellectual property creation. Automate idea validation, literature reviews, and patent drafting with our powerful, all-in-one solution.
      </p>
      <div className="mt-8 animate-fade-in delay-2">
        <a href="#" className="cta-button inline-block bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-indigo-600 hover:to-purple-600">Start Validating Your Idea</a>
        <p className="mt-4 text-sm text-slate-500">Free to start. No credit card required.</p>
      </div>
    </div>
  </header>
);

export default Hero;