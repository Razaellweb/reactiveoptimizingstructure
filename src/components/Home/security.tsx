import { Shield, Lock, EyeOff, Link as LinkIcon } from "lucide-react";

const securityFeatures = [
  {
    icon: Shield,
    title: "Bank-Level Security",
    desc: "We use advanced encryption and multi-factor authentication to keep your data and funds safe.",
  },
  {
    icon: Lock,
    title: "Licensed & Regulated",
    desc: "Fully licensed by the Central Bank of Nigeria (CBN), ensuring compliance and trustworthiness.",
  },
  {
    icon: EyeOff,
    title: "Privacy First",
    desc: "Your financial information is protected with strict privacy policies and no unnecessary data sharing.",
  },
];

const integrations = [
  "Paystack",
  "Flutterwave",
];

export default function Security() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-foreground">Security You Can Trust</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">Your money and personal information are protected with state-of-the-art security measures.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="p-6 bg-card rounded-lg border shadow-sm">
              <feature.icon className="w-10 h-10 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </div>
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-foreground">Secure Integrations</h3>
          <p className="text-muted-foreground mb-8">We partner with leading payment providers in Nigeria for seamless and safe transactions.</p>
          <div className="flex justify-center gap-12 flex-wrap">
            <div className="p-6 bg-card rounded-lg border shadow-sm min-w-[120px]">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-white">PS</div>
              <p className="text-sm text-foreground">Paystack</p>
            </div>
            <div className="p-6 bg-card rounded-lg border shadow-sm min-w-[120px]">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-2 flex items-center justify-center font-bold text-white">FW</div>
              <p className="text-sm text-foreground">Flutterwave</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
