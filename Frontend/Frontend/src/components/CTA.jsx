import { NavLink } from "react-router-dom";
import { useState, useEffect } from 'react';



const CTA = () => {
  const [isSignin, setIsSignin] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsSignin(true)
    }
  })

  return (
    <section className="bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          <span className="block">Ready to propel your next big idea?</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-indigo-200">Stop wasting time with fragmented tools. Start innovating faster today.</p>

        {!isSignin && (
          <NavLink to="/auth/signup" className="mt-8 cta-button w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto">
            Sign Up for Free
          </NavLink>
        )}
      </div>
    </section>
  );

}


export default CTA;