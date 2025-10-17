import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Calendar, Clock, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"

// Sample article data
const articlesData: Record<string, any> = {
  "nigeria-signs-500m-mining-investment": {
    title: "Nigeria Signs $500M Mining Investment Agreement with International Consortium",
    category: "Investment",
    date: "March 15, 2024",
    readTime: "5 min read",
    image: "/mining-agreement-signing-ceremony.jpg",
    author: "Ministry Communications",
    content: `
      <p>In a landmark development for Nigeria's mining sector, the Federal Ministry of Mines and Steel Development has signed a comprehensive investment agreement worth $500 million with an international mining consortium. The agreement, signed at the Ministry headquarters in Abuja, marks one of the largest foreign direct investments in Nigeria's mining sector in recent years.</p>

      <p>The consortium, comprising leading mining companies from Canada, Australia, and South Africa, will develop gold and lithium deposits across Kebbi, Nasarawa, and Plateau States. The project is expected to create over 5,000 direct jobs and thousands more indirect employment opportunities in host communities.</p>

      <h2>Project Scope and Timeline</h2>

      <p>The investment will be deployed over a five-year period, with initial focus on exploration and infrastructure development. The consortium has committed to using state-of-the-art mining technology and adhering to the highest environmental and safety standards.</p>

      <p>According to the Honourable Minister of Mines and Steel Development, "This agreement represents a significant milestone in our efforts to position Nigeria as a leading mining destination in Africa. The investment will not only boost our economy but also demonstrate our commitment to sustainable and responsible mining practices."</p>

      <h2>Economic Impact</h2>

      <p>Economic analysts project that the investment will contribute significantly to Nigeria's GDP and foreign exchange earnings. The project is expected to generate annual revenues exceeding $200 million once full production is achieved, with substantial royalty payments to the federal government.</p>

      <p>The agreement includes provisions for technology transfer, local content development, and community development initiatives. The consortium has committed to sourcing at least 40% of goods and services locally and providing training programs for Nigerian mining professionals.</p>

      <h2>Community Development</h2>

      <p>A key component of the agreement is the Community Development Agreement (CDA), which outlines the consortium's commitments to host communities. These include infrastructure development, healthcare facilities, educational support, and environmental protection measures.</p>

      <p>Representatives from the host communities expressed optimism about the project, noting that proper consultation and engagement have been conducted throughout the negotiation process.</p>

      <h2>Next Steps</h2>

      <p>The consortium will immediately commence detailed geological surveys and environmental impact assessments. Construction of processing facilities and supporting infrastructure is scheduled to begin in the third quarter of 2024, with first production expected by 2026.</p>

      <p>The Ministry has assured stakeholders that rigorous monitoring and compliance mechanisms will be in place to ensure the project delivers on its promises while protecting Nigeria's environmental and social interests.</p>
    `,
  },
}

export default function NewsArticlePage({ params }: { params: { slug: string } }) {
  const article = articlesData[params.slug]

  if (!article) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Breadcrumb */}
        <section className="border-b border-border bg-muted/30 py-4">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/news" className="hover:text-foreground transition-colors">
                News
              </Link>
              <span>/</span>
              <span className="text-foreground line-clamp-1">Article</span>
            </div>
          </div>
        </section>

        {/* Article Header */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <Button asChild variant="ghost" className="mb-6">
              <Link href="/news">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to News
              </Link>
            </Button>

            <div className="flex items-center gap-3 mb-6">
              <Badge variant="secondary">{article.category}</Badge>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{article.readTime}</span>
                </div>
              </div>
            </div>

            <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6 text-balance">
              {article.title}
            </h1>

            <div className="flex items-center justify-between mb-8">
              <div className="text-sm text-muted-foreground">By {article.author}</div>
              <Button variant="outline" size="sm">
                <Share2 className="mr-2 h-4 w-4" />
                Share
              </Button>
            </div>

            <div className="relative aspect-video overflow-hidden rounded-lg mb-12">
              <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
            </div>

            <Separator className="mb-12" />

            {/* Article Content */}
            <div
              className="prose prose-lg max-w-none text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </section>

        {/* Related Articles */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground mb-8">Related Articles</h2>
            <div className="text-center text-muted-foreground py-12">More articles coming soon...</div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

export function generateStaticParams() {
  return Object.keys(articlesData).map((slug) => ({
    slug,
  }))
}
