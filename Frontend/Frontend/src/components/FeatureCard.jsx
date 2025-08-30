const FeatureCard = ({ icon, title, description }) => (
  <div className="feature-card bg-white p-8 rounded-xl border border-slate-200 text-center">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 mx-auto">
      {icon}
    </div>
    <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
    <p className="mt-2 text-slate-600">{description}</p>
  </div>
);

export default FeatureCard;