import logo from "../assets/logo.png";

const Footer = () => (
  <footer className="bg-slate-900 text-white">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="xl:grid xl:grid-cols-3 xl:gap-8">
        <div className="space-y-8 xl:col-span-1">
          <div className="flex-shrink-0 flex items-center space-x-2">
            <img src={logo} alt="AI - Propel logo" className="w-8" />
            <span className="text-xl font-bold text-white">AI Propel</span>
          </div>
          <p className="text-slate-400 text-base">
            Accelerating innovation from concept to patent.
          </p>
        </div>
      </div>
      <div className="mt-8 border-t border-slate-700 pt-8 md:flex md:items-center md:justify-between">
        <p className="mt-8 text-base text-slate-400 md:mt-0 md:order-1">
          &copy; 2025 AI Propel. A Final Year Project by students of the
          University of Central Punjab.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
