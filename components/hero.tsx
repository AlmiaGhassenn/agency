export default function Hero() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance">
              Digital Excellence,{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Delivered</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              We transform ambitious ideas into powerful digital experiences. From stunning web design to cutting-edge
              development and strategic marketing—we're your complete digital partner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-primary/90 transition">
                Start Your Project
              </button>
              <button className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition">
                Watch Our Work
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="w-full aspect-square bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl" />
            <img
              src="/modern-web-design-workspace.png"
              alt="Digital workspace"
              className="absolute inset-0 w-full h-full object-cover rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
