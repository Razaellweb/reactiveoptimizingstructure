import React from 'react'
import Link from "next/link";

const CTA = () => {
  return (
    <section className="mt-[7rem] w-[97%] mx-auto bg-card py-[3rem] border border-border rounded-lg">
      <div className="w-[90%] md:w-[80%] mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="w-full md:w-2/3 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to build your wealth with <span className="text-primary">savewise</span>?
          </h2>
          <p className="text-base pt-4 text-muted-foreground">
            Join thousands of young Nigerians taking control of their finances. Start your journey today with automated savings, smart investments, and quick loans.
          </p>
        </div>
        <div className="w-fit">
          <Link href="/signup">
            <button className='px-7 py-3 rounded-full bg-primary text-primary-foreground text-xl cursor-pointer font-medium border border-transparent hover:shadow-lg transition-shadow'>Get Started Free</button>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CTA