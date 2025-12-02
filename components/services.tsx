import { Palette, Code, TrendingUp } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Palette,
      title: "Web Design",
      description: "Beautiful, user-centric designs that captivate and convert. Every pixel crafted for impact.",
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Scalable, high-performance web applications built with modern technologies and best practices.",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Strategic marketing campaigns that drive growth, engagement, and measurable business results.",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            Comprehensive digital solutions tailored to your unique business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-card p-8 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition group"
              >
                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition">
                  <Icon className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
