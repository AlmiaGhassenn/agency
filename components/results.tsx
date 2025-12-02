export default function Results() {
  const results = [
    {
      metric: "300+",
      label: "Projects Completed",
      highlight: true,
    },
    {
      metric: "95%",
      label: "Client Satisfaction Rate",
      highlight: true,
    },
    {
      metric: "150%",
      label: "Avg. ROI Increase",
      highlight: true,
    },
    {
      metric: "8 Years",
      label: "Industry Experience",
      highlight: false,
    },
  ]

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Results That{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Speak</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {results.map((item, index) => (
            <div
              key={index}
              className={`text-center p-8 rounded-xl ${item.highlight ? "bg-card border-2 border-primary" : "bg-card/50"}`}
            >
              <div
                className={`text-4xl md:text-5xl font-bold mb-2 ${item.highlight ? "text-primary" : "text-foreground"}`}
              >
                {item.metric}
              </div>
              <p className="text-foreground/70">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
