const TestimonialCard = ({ quote, name, title, imgSrc, gradient, iconColor }) => (
  <div className={`bg-gradient-to-br ${gradient} p-8 rounded-xl relative overflow-hidden`}>
    <svg className={`absolute top-0 left-0 w-16 h-16 ${iconColor} transform -translate-x-4 -translate-y-4`} fill="currentColor" viewBox="0 0 32 32">
        <path d="M9.333 4C4.186 4 0 8.186 0 13.333c0 4.374 3.107 8.04 7.2 9.134L6 28h6v-8C12 9.79 10.21 8 8 8c-1.105 0-2 .895-2 2s.895 2 2 2h2.667C10.13 14.667 9.333 17.333 9.333 20H12v-4.667C12 8.187 9.333 4 9.333 4zM25.333 4C20.186 4 16 8.186 16 13.333c0 4.374 3.107 8.04 7.2 9.134L22 28h6v-8c0-10.21-1.79-12-4-12-1.105 0-2 .895-2 2s.895 2 2 2h2.667C26.13 14.667 25.333 17.333 25.333 20H28v-4.667C28 8.187 25.333 4 25.333 4z"></path>
    </svg>
    <p className="relative text-slate-600">{quote}</p>
    <div className="mt-6 flex items-center">
      <img className="h-12 w-12 rounded-full" src={imgSrc} alt="Reviewer" />
      <div className="ml-4">
        <div className="text-base font-medium text-slate-900">{name}</div>
        <div className="text-sm text-slate-500">{title}</div>
      </div>
    </div>
  </div>
);

export default TestimonialCard;