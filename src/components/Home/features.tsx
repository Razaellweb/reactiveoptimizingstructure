import { PiggyBank, TrendingUp, CreditCard, Users } from "lucide-react";

const features = [
  {
    icon: PiggyBank,
    title: "Automate Savings to Build Habits Without Effort",
    desc: "Set up recurring savings plans that run automatically, helping you build financial discipline effortlessly.",
  },
  {
    icon: TrendingUp,
    title: "Access Curated, Low-Risk Investments Tailored for Beginners",
    desc: "Discover handpicked investment opportunities designed for new investors, with expert guidance and growth charts.",
  },
  {
    icon: CreditCard,
    title: "Get Instant Short-Term Loans Quickly and Securely",
    desc: "Apply for quick loans and get funds in minutes, secured with mobile icons and without the hassle of traditional banks.",
  },
  {
    icon: Users,
    title: "Join Digital Group Savings Like Ajo/Esusu for Community Support",
    desc: "Connect with others in digital savings groups inspired by traditional Nigerian models, fostering community and trust.",
  },
];

export default function Features() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 text-foreground">Why Choose savewise?</h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">Discover how savewise makes financial management simple, secure, and tailored for you.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 p-6 rounded-lg border bg-card shadow-sm hover:shadow-md transition-shadow">
              <feature.icon className="w-8 h-8 text-primary mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
