import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Target, Eye, Award, Users, Building2, TrendingUp, Shield, Globe } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Integrity",
      description: "Upholding the highest standards of transparency and ethical conduct in all operations.",
    },
    {
      icon: TrendingUp,
      title: "Sustainability",
      description: "Promoting environmentally responsible mining practices for future generations.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Fostering partnerships between government, private sector, and communities.",
    },
    {
      icon: Globe,
      title: "Innovation",
      description: "Embracing modern technology and best practices in mineral resource development.",
    },
  ]

  const objectives = [
    "Develop and implement policies for sustainable exploitation of Nigeria's mineral resources",
    "Promote private sector investment in the mining and steel development sectors",
    "Ensure compliance with mining regulations and environmental standards",
    "Facilitate the growth of artisanal and small-scale mining operations",
    "Enhance the contribution of the mining sector to Nigeria's GDP",
    "Promote value addition and local processing of mineral resources",
    "Develop human capacity in mining engineering and geosciences",
    "Foster international cooperation in mineral resource development",
  ]

  const leadership = [
    {
      name: "Hon. Minister",
      position: "Minister of Mines and Steel Development",
      image: "/government-official-portrait-minister.jpg",
    },
    {
      name: "Permanent Secretary",
      position: "Permanent Secretary",
      image: "/government-official-portrait-secretary.jpg",
    },
    {
      name: "Director General",
      position: "Director General, Mining Cadastre Office",
      image: "/government-official-portrait-director.jpg",
    },
  ]

  const departments = [
    {
      name: "Mining Cadastre Office",
      description: "Manages mineral title administration and licensing processes.",
    },
    {
      name: "Mines Inspectorate Department",
      description: "Ensures compliance with mining regulations and safety standards.",
    },
    {
      name: "Artisanal and Small Scale Mining",
      description: "Supports and regulates small-scale mining operations nationwide.",
    },
    {
      name: "Mines Environmental Compliance",
      description: "Monitors environmental impact and ensures sustainable practices.",
    },
    {
      name: "Steel Development",
      description: "Promotes the development of Nigeria's steel industry.",
    },
    {
      name: "Solid Minerals Development Fund",
      description: "Provides financial support for mining sector development.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-16 lg:py-20">
          <div className="absolute inset-0 bg-[url('/government-building-architecture.jpg')] opacity-10 bg-cover bg-center" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                About the Ministry
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Leading Nigeria's transformation into a global mining powerhouse through sustainable resource
                development and strategic partnerships.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <Card className="border-2">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">Our Mission</h2>
                  </div>
                  <p className="text-foreground leading-relaxed">
                    To oversee the transformation and growth of the mining and steel development sector through the
                    sustainable exploitation of Nigeria's mineral resources, ensuring economic diversification, job
                    creation, and improved livelihoods for all Nigerians while maintaining environmental integrity.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Eye className="h-6 w-6 text-primary" />
                    </div>
                    <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">Our Vision</h2>
                  </div>
                  <p className="text-foreground leading-relaxed">
                    To position Nigeria as a leading global player in the mining and steel development sector,
                    leveraging our vast mineral resources to drive sustainable economic growth, technological
                    advancement, and prosperity for present and future generations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Separator />

        {/* Core Values */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Guiding principles that shape our approach to mineral resource development
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <Card key={value.title} className="text-center hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground">Strategic Objectives</h2>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {objectives.map((objective, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary-foreground">{index + 1}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{objective}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                Leadership
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experienced leaders driving Nigeria's mining sector transformation
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {leadership.map((leader) => (
                <Card key={leader.name} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-80 overflow-hidden bg-muted">
                    <Image src={leader.image || "/placeholder.svg"} alt={leader.name} fill className="object-cover" />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{leader.name}</h3>
                    <p className="text-sm text-muted-foreground">{leader.position}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Departments */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Building2 className="h-8 w-8 text-primary" />
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Departments & Agencies
                </h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Specialized units working together to advance Nigeria's mining sector
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {departments.map((dept) => (
                <Card key={dept.name} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-2">{dept.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{dept.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* History */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-6">
                Our History
              </h2>
              <div className="prose prose-sm max-w-none text-foreground leading-relaxed space-y-4">
                <p>
                  The Federal Ministry of Mines and Steel Development was established to harness Nigeria's vast mineral
                  resources for national development. With over 44 different types of minerals spread across more than
                  500 locations in the country, Nigeria possesses one of Africa's most diverse mineral endowments.
                </p>
                <p>
                  Since its inception, the Ministry has worked tirelessly to create an enabling environment for mining
                  investments, modernize the regulatory framework, and promote sustainable mining practices. The
                  introduction of the Nigerian Minerals and Mining Act has provided a robust legal framework for mineral
                  resource development.
                </p>
                <p>
                  Today, the Ministry continues to drive the transformation of Nigeria's mining sector through strategic
                  initiatives including the National Integrated Mineral Exploration Programme, the Mining Cadastre
                  System, and various capacity building programs aimed at developing local expertise in mining and
                  mineral processing.
                </p>
                <p>
                  Our commitment to transparency, good governance, and sustainable development has positioned Nigeria as
                  an attractive destination for mining investments while ensuring that mineral wealth benefits all
                  Nigerians and contributes to economic diversification beyond oil and gas.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
