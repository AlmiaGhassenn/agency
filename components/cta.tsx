export default function CTA() {
  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl p-12 md:p-16 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
          Ready to Transform Your Digital Presence?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
          Let's discuss how we can bring your vision to life with innovative design and development.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-3 bg-primary-foreground text-primary rounded-full font-semibold hover:bg-primary-foreground/90 transition">
            Start Your Project
          </button>
          <button className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-full font-semibold hover:bg-primary-foreground/10 transition">
            Schedule a Call
          </button>
        </div>
      </div>
    </section>
  )
}
