import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Newspaper, Calendar, Search, ArrowRight, TrendingUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function NewsPage() {
  const featuredNews = {
    title: "Nigeria Signs $500M Mining Investment Agreement with International Consortium",
    category: "Investment",
    date: "March 15, 2024",
    excerpt:
      "The Federal Ministry of Mines and Steel Development has signed a landmark agreement with an international mining consortium to develop gold and lithium deposits across three states, creating over 5,000 jobs.",
    image: "/mining-agreement-signing-ceremony.jpg",
    slug: "nigeria-signs-500m-mining-investment",
  }

  const newsArticles = [
    {
      title: "New Mining Cadastre System Launched to Streamline License Applications",
      category: "Technology",
      date: "March 12, 2024",
      excerpt:
        "Digital platform reduces processing time by 60% and enhances transparency in mineral title administration.",
      image: "/digital-mining-cadastre-system.jpg",
      slug: "new-mining-cadastre-system-launched",
    },
    {
      title: "Nigeria Discovers Major Rare Earth Elements Deposit in Plateau State",
      category: "Discovery",
      date: "March 8, 2024",
      excerpt:
        "Geological survey reveals significant deposits of neodymium and dysprosium, critical for renewable energy technologies.",
      image: "/rare-earth-elements-discovery.jpg",
      slug: "major-rare-earth-elements-deposit-discovered",
    },
    {
      title: "Artisanal Miners Receive Training in Sustainable Mining Practices",
      category: "Training",
      date: "March 5, 2024",
      excerpt:
        "Over 2,000 artisanal miners complete certification program focused on safety, environmental protection, and efficiency.",
      image: "/artisanal-miners-training-program.jpg",
      slug: "artisanal-miners-training-program",
    },
    {
      title: "Export of Processed Gemstones Increases 45% Year-Over-Year",
      category: "Trade",
      date: "March 1, 2024",
      excerpt:
        "Value addition initiatives drive growth in gemstone exports, with major markets in Asia and Europe expanding.",
      image: "/gemstone-export-growth-statistics.jpg",
      slug: "gemstone-exports-increase-45-percent",
    },
    {
      title: "Ministry Announces New Environmental Standards for Mining Operations",
      category: "Regulation",
      date: "February 28, 2024",
      excerpt:
        "Updated guidelines emphasize water management, biodiversity protection, and community engagement requirements.",
      image: "/environmental-mining-standards.jpg",
      slug: "new-environmental-standards-announced",
    },
    {
      title: "Solar-Powered Mining Initiative Reduces Carbon Footprint by 30%",
      category: "Sustainability",
      date: "February 25, 2024",
      excerpt:
        "Pilot program demonstrates viability of renewable energy in mining operations, with plans for nationwide expansion.",
      image: "/solar-powered-mining-operation.jpg",
      slug: "solar-powered-mining-initiative",
    },
    {
      title: "International Mining Conference Set for Abuja in June 2024",
      category: "Events",
      date: "February 22, 2024",
      excerpt:
        "Annual conference to showcase investment opportunities and bring together global mining industry leaders.",
      image: "/international-mining-conference.jpg",
      slug: "international-mining-conference-2024",
    },
    {
      title: "New Steel Processing Plant Opens in Kogi State",
      category: "Infrastructure",
      date: "February 18, 2024",
      excerpt:
        "State-of-the-art facility with capacity to process 500,000 tonnes annually begins operations, creating 1,200 jobs.",
      image: "/steel-processing-plant-opening.jpg",
      slug: "new-steel-processing-plant-opens",
    },
    {
      title: "Ministry Partners with Universities for Mining Engineering Programs",
      category: "Education",
      date: "February 15, 2024",
      excerpt:
        "Collaboration aims to develop local expertise and research capabilities in mineral exploration and processing.",
      image: "/university-mining-engineering-partnership.jpg",
      slug: "university-mining-engineering-partnership",
    },
  ]

  const categories = ["All", "Investment", "Discovery", "Technology", "Regulation", "Training", "Events"]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-16 lg:py-20">
          <div className="absolute inset-0 bg-[url('/news-media-journalism-concept.jpg')] opacity-10 bg-cover bg-center" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground mb-4">
                <Newspaper className="h-4 w-4" />
                Latest Updates
              </div>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                News & Updates
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Stay informed about the latest developments, discoveries, and initiatives in Nigeria's mining and steel
                development sector.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="border-b border-border bg-card py-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input type="search" placeholder="Search news articles..." className="pl-10" />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button key={category} variant={category === "All" ? "default" : "outline"} size="sm">
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground">Featured Story</h2>
            </div>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-80 lg:h-auto overflow-hidden">
                  <Image
                    src={featuredNews.image || "/placeholder.svg"}
                    alt={featuredNews.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="secondary">{featuredNews.category}</Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredNews.date}</span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-foreground mb-4 lg:text-3xl">
                    {featuredNews.title}
                  </h3>
                  <p className="text-foreground leading-relaxed mb-6">{featuredNews.excerpt}</p>
                  <Button asChild>
                    <Link href={`/news/${featuredNews.slug}`}>
                      Read Full Story
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>

        {/* Recent News Grid */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground mb-8">Recent News</h2>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {newsArticles.map((article) => (
                <Card key={article.slug} className="overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={article.image || "/placeholder.svg"}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="outline" className="text-xs">
                        {article.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 line-clamp-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">{article.excerpt}</p>
                    <Button asChild variant="link" className="p-0 h-auto">
                      <Link href={`/news/${article.slug}`}>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button variant="outline" size="lg">
                Load More Articles
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Card className="overflow-hidden bg-primary text-primary-foreground">
              <CardContent className="p-12 text-center">
                <Newspaper className="h-12 w-12 mx-auto mb-6" />
                <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Subscribe to Our Newsletter
                </h2>
                <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Get the latest news, updates, and insights from Nigeria's mining sector delivered directly to your
                  inbox.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    className="bg-primary-foreground text-foreground border-0"
                  />
                  <Button variant="secondary" size="lg" className="flex-shrink-0">
                    Subscribe
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
