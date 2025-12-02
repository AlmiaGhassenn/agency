export default function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "/modern-ecommerce-website.png",
    },
    {
      title: "SaaS Dashboard",
      category: "Design + Development",
      image: "/analytics-dashboard.png",
    },
    {
      title: "Brand Identity",
      category: "Design",
      image: "/brand-design-mockup.jpg",
    },
  ]

  return (
    <section id="portfolio" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Work</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Showcase of our latest and greatest digital projects.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-80 bg-muted rounded-xl overflow-hidden mb-4">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                  <button className="px-6 py-2 bg-primary text-primary-foreground rounded-full font-medium opacity-0 group-hover:opacity-100 transition">
                    View Case Study
                  </button>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-1">{project.title}</h3>
              <p className="text-foreground/60">{project.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
