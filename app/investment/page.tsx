import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  TrendingUp,
  DollarSign,
  Globe,
  Users,
  Shield,
  Zap,
  MapPin,
  BarChart3,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function InvestmentPage() {
  const opportunities = [
    {
      title: "Gold Mining - Kebbi State",
      location: "Kebbi State",
      mineral: "Gold",
      investment: "$50M - $200M",
      roi: "18-25% annually",
      status: "Open",
      image: "/gold-mining-site-aerial-view.jpg",
      description:
        "Large-scale gold mining opportunity in proven reserves with existing infrastructure. Estimated reserves of 200+ tonnes.",
      highlights: [
        "Proven reserves with geological surveys completed",
        "Existing road and power infrastructure",
        "Skilled local workforce available",
        "Government incentives for large-scale operations",
      ],
    },
    {
      title: "Lithium Extraction - Nasarawa",
      location: "Nasarawa State",
      mineral: "Lithium",
      investment: "$30M - $100M",
      roi: "22-30% annually",
      status: "Open",
      image: "/lithium-mining-extraction-site.jpg",
      description:
        "Strategic lithium deposits ideal for battery production. High-grade spodumene with growing global demand.",
      highlights: [
        "High-grade lithium deposits",
        "Strategic location near processing facilities",
        "Growing EV battery market demand",
        "Tax incentives for mineral processing",
      ],
    },
    {
      title: "Gemstone Processing Facility",
      location: "Plateau State",
      mineral: "Mixed Gemstones",
      investment: "$10M - $40M",
      roi: "20-28% annually",
      status: "Open",
      image: "/gemstone-processing-facility-modern.jpg",
      description:
        "Establish a modern gemstone cutting and polishing facility to add value to locally mined precious stones.",
      highlights: [
        "Access to diverse gemstone sources",
        "Export market connections established",
        "Skilled artisan workforce",
        "Value addition incentives",
      ],
    },
    {
      title: "Iron Ore - Kogi State",
      location: "Kogi State",
      mineral: "Iron Ore",
      investment: "$100M - $500M",
      roi: "15-22% annually",
      status: "Open",
      image: "/iron-ore-mining-industrial-site.jpg",
      description:
        "Massive iron ore deposits suitable for steel production. Estimated reserves exceed 3 billion tonnes.",
      highlights: [
        "Massive proven reserves",
        "Rail and river transport access",
        "Domestic steel industry demand",
        "Long-term supply contracts available",
      ],
    },
    {
      title: "Barite Mining - Taraba State",
      location: "Taraba State",
      mineral: "Barite",
      investment: "$15M - $60M",
      roi: "19-26% annually",
      status: "Open",
      image: "/barite-mining-operation-site.jpg",
      description:
        "High-quality barite deposits for oil and gas drilling applications. Strong domestic and export demand.",
      highlights: [
        "High-purity barite deposits",
        "Oil and gas industry demand",
        "Export opportunities to West Africa",
        "Established logistics networks",
      ],
    },
    {
      title: "Coal Mining - Enugu State",
      location: "Enugu State",
      mineral: "Coal",
      investment: "$40M - $150M",
      roi: "16-23% annually",
      status: "Open",
      image: "/coal-mining-industrial-operation.jpg",
      description:
        "Bituminous coal deposits for power generation and industrial use. Historical mining area with infrastructure.",
      highlights: [
        "Proven coal reserves",
        "Existing mining infrastructure",
        "Power sector demand growing",
        "Cement industry applications",
      ],
    },
  ]

  const benefits = [
    {
      icon: Globe,
      title: "Strategic Location",
      description: "Access to West African markets and major shipping routes through Atlantic ports.",
    },
    {
      icon: Users,
      title: "Skilled Workforce",
      description: "Large pool of trained mining professionals and technical expertise.",
    },
    {
      icon: Shield,
      title: "Legal Protection",
      description: "Robust legal framework protecting foreign investments and mineral rights.",
    },
    {
      icon: Zap,
      title: "Infrastructure",
      description: "Improving road, rail, and power infrastructure supporting mining operations.",
    },
    {
      icon: DollarSign,
      title: "Tax Incentives",
      description: "Pioneer status, tax holidays, and duty exemptions for mining investments.",
    },
    {
      icon: BarChart3,
      title: "Market Growth",
      description: "Rapidly expanding domestic market and strong export potential.",
    },
  ]

  const incentives = [
    "3-5 year tax holiday for pioneer companies",
    "Duty-free importation of mining equipment",
    "100% foreign ownership permitted",
    "Repatriation of profits and dividends allowed",
    "Capital allowances up to 95% in first year",
    "Accelerated depreciation on mining assets",
    "Free trade zone benefits available",
    "Investment protection agreements",
  ]

  const stats = [
    { label: "Mineral Types", value: "44+", icon: TrendingUp },
    { label: "Investment Value", value: "$2.5B+", icon: DollarSign },
    { label: "Active Projects", value: "150+", icon: BarChart3 },
    { label: "Job Creation", value: "50K+", icon: Users },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-16 lg:py-20">
          <div className="absolute inset-0 bg-[url('/mining-investment-business-concept.jpg')] opacity-10 bg-cover bg-center" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground mb-4">
                <TrendingUp className="h-4 w-4" />
                High-Return Opportunities
              </div>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Investment Opportunities
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Discover lucrative investment prospects in Nigeria's thriving mining sector. From precious metals to
                industrial minerals, explore opportunities with strong returns and government support.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-card py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <stat.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary lg:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Investment Opportunities */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                Featured Investment Projects
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Carefully selected opportunities with strong potential returns
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {opportunities.map((opportunity) => (
                <Card key={opportunity.title} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={opportunity.image || "/placeholder.svg"}
                      alt={opportunity.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                        {opportunity.status}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                      <Badge variant="outline" className="flex-shrink-0">
                        {opportunity.mineral}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{opportunity.location}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{opportunity.description}</p>

                    <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-muted/30 rounded-lg">
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Investment Range</div>
                        <div className="text-sm font-semibold text-foreground">{opportunity.investment}</div>
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">Expected ROI</div>
                        <div className="text-sm font-semibold text-primary">{opportunity.roi}</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-foreground mb-2">Key Highlights:</h4>
                      <ul className="space-y-1">
                        {opportunity.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 className="h-3 w-3 text-primary flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button asChild className="w-full">
                      <Link href="/contact">
                        Request Information
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Separator />

        {/* Benefits */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                Why Invest in Nigeria?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Strategic advantages for mining investments
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="text-center hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Incentives */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-12">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                  Investment Incentives
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Government support and benefits for mining investors
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {incentives.map((incentive, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-card rounded-lg">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground leading-relaxed">{incentive}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center mb-12">
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                  Investment Process
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Simple steps to start your mining investment in Nigeria
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    step: "1",
                    title: "Initial Consultation",
                    description:
                      "Contact our investment team to discuss opportunities and requirements. We'll provide detailed project information and answer your questions.",
                  },
                  {
                    step: "2",
                    title: "Due Diligence",
                    description:
                      "Review geological surveys, feasibility studies, and financial projections. Conduct site visits and meet with local stakeholders.",
                  },
                  {
                    step: "3",
                    title: "Company Registration",
                    description:
                      "Register your Nigerian company and obtain necessary business permits. We can connect you with legal and administrative support.",
                  },
                  {
                    step: "4",
                    title: "License Application",
                    description:
                      "Apply for appropriate mining licenses through the Mining Cadastre Office. Our team assists with documentation and compliance.",
                  },
                  {
                    step: "5",
                    title: "Project Development",
                    description:
                      "Begin operations with support from government agencies. Access incentives, infrastructure, and ongoing regulatory assistance.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <span className="text-lg font-bold text-primary-foreground">{item.step}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl mb-4">
                Ready to Invest?
              </h2>
              <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
                Connect with our investment team to explore opportunities and start your journey in Nigeria's mining
                sector.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">Schedule Consultation</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  <Link href="/resources">View Regulations</Link>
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
