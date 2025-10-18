import Features from "@/components/Home/features";
import HowItWorks from "@/components/Home/how-it-works";
import Security from "@/components/Home/security";
import SuccessStories from "@/components/Home/success-stories";
import CTA from "@/components/cta";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mt-[4rem] md:mt-[6.5rem] mb-[10rem]">
      <section className="w-full flex flex-col lg:flex-row items-start justify-between gap-8 px-4">
        <div className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
          <div className="w-fit flex items-center mx-auto lg:mx-0 gap-2 px-3 py-2 bg-secondary rounded-full mb-4">
            <span className="text-sm font-medium text-muted-foreground">Trusted by young Nigerians</span>
          </div>

          <h1 className="text-3xl md:text-4xl xl:text-5xl font-bold pt-4 mb-6">
            Build wealth effortlessly: <span className="text-primary">Save, invest, and borrow smartly in Nigeria</span>
          </h1>

          <p className="text-base text-muted-foreground mb-6 max-w-lg">
            savewise is your trusted digital platform for automated savings, low-risk investments, and instant loans, designed specifically for young Nigerians to foster financial discipline and independence from unreliable traditional banking.
          </p>

          <Link href="/signup">
            <button className='px-7 py-3 rounded-full bg-primary text-primary-foreground text-xl cursor-pointer font-medium mb-8 lg:mb-0'>Get Started Free</button>
          </Link>
        </div>

        <div className="relative w-full lg:w-1/2 order-1 lg:order-2 mt-8 lg:mt-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=600&fit=crop" 
            alt="Young Nigerian professional using savewise mobile app for savings and investments" 
            className="w-full h-[60vh] lg:h-[70vh] object-cover rounded-lg shadow-xl transition-transform hover:scale-105 duration-300" 
          />
        </div>
      </section>

      <Features />

      <HowItWorks />

      <Security />

      <SuccessStories />

      <CTA />
    </main>
  );
}
