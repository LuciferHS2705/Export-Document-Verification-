import { CheckCircle2, FileSearch, GitCompare, MessageSquareText, BadgeCheck, Zap } from "lucide-react";

const features = [
  {
    icon: FileSearch,
    title: "Document Validation",
    description: "Checks all mandatory fields—currency, Incoterms, HS code format, buyer details, and more.",
    gradient: "from-primary to-accent",
  },
  {
    icon: GitCompare,
    title: "Cross-Document Check",
    description: "Compares Commercial Invoice and Packing List for quantity, weight, and buyer info consistency.",
    gradient: "from-accent to-info",
  },
  {
    icon: MessageSquareText,
    title: "AI Explanations",
    description: "AI-powered explanations of why documents may be rejected—in simple, jargon-free language.",
    gradient: "from-info to-primary",
  },
  {
    icon: BadgeCheck,
    title: "Readiness Indicator",
    description: "Get a clear 'Submission Ready' or 'Needs Attention' status before sharing with banks or CHAs.",
    gradient: "from-success to-accent",
  },
];

const SolutionSection = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Zap className="h-4 w-4" />
            <span>The Xpo Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Validate Before You Submit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Xpo is a pre-submission checker that catches errors before they cause problems—
            giving you confidence in your export documentation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-8 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300 animate-slide-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              {/* Icon with gradient */}
              <div className={`relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} text-primary-foreground mb-6 group-hover:scale-110 transition-transform shadow-soft`}>
                <feature.icon className="h-7 w-7" />
              </div>
              
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              
              {/* Arrow indicator */}
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-16 p-6 rounded-2xl bg-muted/50 border border-border/50 max-w-3xl mx-auto">
          <p className="text-sm text-muted-foreground text-center leading-relaxed">
            <strong className="text-foreground">Important:</strong> Xpo does not automate exports or integrate with government systems. 
            It focuses solely on reducing human errors at the documentation stage.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
