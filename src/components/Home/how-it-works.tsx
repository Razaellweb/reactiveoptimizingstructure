import { PiggyBank, TrendingUp, CreditCard, ArrowRight } from "lucide-react";

const steps = [
  {
    number: 1,
    title: "Automate Your Savings",
    desc: "Sign up and set up your automated savings plan. savewise deducts small amounts regularly to help you build habits without thinking about it.",
    icon: PiggyBank,
  },
  {
    number: 2,
    title: "Explore Investments",
    desc: "Browse our marketplace of low-risk investments. Invest with confidence using tools like growth charts and educational resources.",
    icon: TrendingUp,
  },
  {
    number: 3,
    title: "Access Loans Instantly",
    desc: "Need cash? Request an instant short-term loan backed by your savings history. Funds are transferred securely and quickly.",
    icon: CreditCard,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 px-4 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4 text-foreground">How savewise Works</h2>
        <p className="text-center text-muted-foreground mb-16 max-w-3xl mx-auto">From saving to borrowing, our platform makes financial growth simple and accessible for everyone.</p>
        <div className="space-y-8 max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center gap-6 p-6 bg-card rounded-lg border shadow-sm md:flex-row flex-col">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                {step.number}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-semibold mb-2 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground mb-4">{step.desc}</p>
                <step.icon className="w-6 h-6 text-primary inline-block" />
              </div>
              {index < steps.length - 1 && <ArrowRight className="w-6 h-6 text-muted-foreground hidden md:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
