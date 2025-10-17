import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Gem, TrendingUp, FileText, Shield, Users, Award } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Carousel } from "@/components/carousel"

export default function HomePage() {
  const featuredStones = [
    {
      name: "Emerald",
      location: "Kaduna State",
      image: "/natural-emerald-gemstone.jpg",
    },
    {
      name: "Sapphire",
      location: "Plateau State",
      image: "/natural-sapphire-gemstone.jpg",
    },
    {
      name: "Tourmaline",
      location: "Oyo State",
      image: "/natural-tourmaline-gemstone.jpg",
    },
  ]

  const stats = [
    { label: "Active Mining Sites", value: "2,500+" },
    { label: "Precious Stone Types", value: "44" },
    { label: "Licensed Operators", value: "1,200+" },
    { label: "Annual Revenue", value: "₦180B" },
  ]

  const services = [
    {
      icon: FileText,
      title: "Mining Licenses",
      description: "Apply for exploration and mining licenses with streamlined processes.",
    },
    {
      icon: Shield,
      title: "Regulations",
      description: "Access comprehensive mining regulations and compliance guidelines.",
    },
    {
      icon: TrendingUp,
      title: "Investment",
      description: "Explore investment opportunities in Nigeria's mining sector.",
    },
    {
      icon: Users,
      title: "Partnerships",
      description: "Collaborate with government and private sector stakeholders.",
    },
  ]

  const carouselItems = [
    <div
      key="1"
      className="relative w-full h-full bg-gradient-to-br from-emerald-600 to-emerald-900 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-40 h-40 bg-emerald-400 rounded-full animate-float" />
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-emerald-300 rounded-full animate-float-reverse" />
      </div>
      <div className="relative z-10 text-center text-white px-6">
        <h2 className="text-5xl font-bold mb-4 animate-slide-in-up">Emerald Excellence</h2>
        <p className="text-xl text-emerald-100">Nigeria's most prized gemstone</p>
      </div>
    </div>,
    <div
      key="2"
      className="relative w-full h-full bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-10 w-48 h-48 bg-blue-400 rounded-full animate-float" />
        <div className="absolute bottom-10 left-20 w-36 h-36 bg-blue-300 rounded-full animate-float-reverse" />
      </div>
      <div className="relative z-10 text-center text-white px-6">
        <h2 className="text-5xl font-bold mb-4 animate-slide-in-up">Sapphire Splendor</h2>
        <p className="text-xl text-blue-100">Rare and radiant beauty</p>
      </div>
    </div>,
    <div
      key="3"
      className="relative w-full h-full bg-gradient-to-br from-pink-600 to-rose-900 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-1/4 w-44 h-44 bg-pink-400 rounded-full animate-float" />
        <div className="absolute bottom-20 right-1/4 w-40 h-40 bg-rose-300 rounded-full animate-float-reverse" />
      </div>
      <div className="relative z-10 text-center text-white px-6">
        <h2 className="text-5xl font-bold mb-4 animate-slide-in-up">Ruby Radiance</h2>
        <p className="text-xl text-rose-100">The king of gemstones</p>
      </div>
    </div>,
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Enhanced Hero Section with Carousel */}
        <section className="relative overflow-hidden">
          <Carousel items={carouselItems} autoPlay interval={6000} />
        </section>

        {/* Animated Stats Section */}
        <section className="border-b border-border bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center p-6 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-all duration-300 hover:bg-white/10 animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-400 to-pink-400 lg:text-4xl animate-color-pulse">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Stones with Enhanced Animations */}
        <section className="py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-400 rounded-full blur-3xl animate-float-reverse" />
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-400 rounded-full blur-3xl animate-pulse" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-blue-500/20 px-4 py-1.5 text-sm font-medium text-emerald-600 mb-4 border border-emerald-500/30 animate-pulse-glow">
                <Gem className="h-4 w-4 animate-rotate-slow" />
                Featured Collection
              </div>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl animate-slide-in-up">
                Nigeria's{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">
                  Precious Stones
                </span>
              </h2>
              <p
                className="mt-4 text-lg text-muted-foreground leading-relaxed animate-slide-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                Explore our most remarkable gemstone discoveries from across the nation
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredStones.map((stone, index) => (
                <div
                  key={stone.name}
                  className="group relative animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-lg blur opacity-0 group-hover:opacity-100 transition duration-300 animate-gradient-shift" />
                  <div className="relative bg-white rounded-lg overflow-hidden">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={stone.image || "/placeholder.svg"}
                        alt={stone.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-emerald-600 transition-colors">
                        {stone.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">{stone.location}</p>
                      <Button asChild variant="link" className="p-0 h-auto text-emerald-600 hover:text-emerald-700">
                        <Link href={`/stones/${stone.name.toLowerCase()}`}>
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-emerald-600 to-blue-600 hover:from-emerald-700 hover:to-blue-700 text-white border-0 animate-scale-pulse"
              >
                <Link href="/stones">View All Precious Stones</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Enhanced Services Section */}
        <section className="bg-gradient-to-b from-slate-50 to-slate-100 py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400 rounded-full blur-3xl animate-float" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl animate-float-reverse" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl animate-slide-in-up">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-pink-600">
                  Services
                </span>
              </h2>
              <p
                className="mt-4 text-lg text-muted-foreground leading-relaxed animate-slide-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                Comprehensive support for mining operations and investments
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="group relative animate-slide-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-400 via-blue-400 to-pink-400 rounded-lg blur opacity-0 group-hover:opacity-75 transition duration-300" />
                  <div className="relative bg-white rounded-lg p-6 text-center hover:shadow-xl transition-shadow">
                    <div className="mx-auto w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <service.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-emerald-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Enhanced CTA Section */}
        <section className="py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 via-blue-600 to-pink-600 opacity-90" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full animate-float" />
            <div className="absolute bottom-20 right-20 w-32 h-32 bg-white rounded-full animate-float-reverse" />
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-white rounded-full animate-pulse" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-12 text-center">
              <Award className="h-16 w-16 mx-auto mb-6 text-white animate-bounce-slow" />
              <h2 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4 animate-slide-in-up">
                Partner With Us
              </h2>
              <p
                className="text-lg text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                Join us in developing Nigeria's mining sector. Explore investment opportunities and contribute to
                sustainable mineral resource development.
              </p>
              <div
                className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                <Button asChild size="lg" className="bg-white text-emerald-600 hover:bg-white/90 font-semibold">
                  <Link href="/investment">Investment Opportunities</Link>
                </Button>
                <Button asChild size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white/10">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
