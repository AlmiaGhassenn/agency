export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Discovery & Strategy",
      description: "We dive deep to understand your business, goals, and target audience.",
    },
    {
      number: "02",
      title: "Design & Planning",
      description: "Creating beautiful concepts and detailed roadmaps for execution.",
    },
    {
      number: "03",
      title: "Development & Build",
      description: "Building robust solutions with cutting-edge technology and best practices.",
    },
    {
      number: "04",
      title: "Launch & Optimize",
      description: "Deploying with precision and continuously optimizing for performance.",
    },
  ]

  return (
    <section id="process" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Process</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            A proven methodology that transforms your vision into reality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 border-2 border-primary">
                  <span className="text-2xl font-bold text-primary">{step.number}</span>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
