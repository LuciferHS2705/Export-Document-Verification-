import { XCircle, Clock, DollarSign, HelpCircle } from "lucide-react";

const problems = [
  {
    icon: XCircle,
    title: "Missing Mandatory Fields",
    description: "Export invoices rejected due to incomplete buyer details, HS codes, or Incoterms",
    stat: "40%",
    statLabel: "of rejections",
  },
  {
    icon: Clock,
    title: "Delays After Submission",
    description: "Errors detected only after submission to banks or CHAs, causing weeks of delays",
    stat: "2-3",
    statLabel: "weeks avg delay",
  },
  {
    icon: DollarSign,
    title: "Cash-Flow Impact",
    description: "Correction cycles hurt cash-flow, especially for small and first-time exporters",
    stat: "₹50K+",
    statLabel: "potential loss",
  },
  {
    icon: HelpCircle,
    title: "Unclear Rejections",
    description: "Vague rejection reasons from banks with no clear explanation of what went wrong",
    stat: "60%",
    statLabel: "unclear feedback",
  },
];

const ProblemSection = () => {
  return (
    <section id="problem" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/30" />
      <div className="absolute inset-0 tech-grid opacity-20" />
      
      <div className="container relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-destructive/30 bg-destructive/5 px-4 py-1.5 text-sm font-medium text-destructive mb-4">
            <XCircle className="h-4 w-4" />
            <span>The Problem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Why Export Documents Get Rejected
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Small Indian exporters lose time and money due to avoidable documentation errors—
            errors that could be caught before submission.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-destructive/10 text-destructive mb-5 group-hover:scale-110 transition-transform">
                <problem.icon className="h-7 w-7" />
              </div>
              
              {/* Stat badge */}
              <div className="absolute top-6 right-6 text-right">
                <div className="text-2xl font-bold text-foreground">{problem.stat}</div>
                <div className="text-xs text-muted-foreground">{problem.statLabel}</div>
              </div>
              
              <h3 className="text-lg font-semibold mb-2">{problem.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{problem.description}</p>
              
              {/* Decorative line */}
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r from-destructive/0 via-destructive/30 to-destructive/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
