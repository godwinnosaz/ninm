import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, BookOpen, Scale, Shield, CheckCircle2, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function ResourcesPage() {
  const licenseTypes = [
    {
      name: "Reconnaissance Permit",
      duration: "1 year (renewable)",
      area: "Up to 5,000 km²",
      description: "Allows preliminary exploration to identify mineral potential in a designated area.",
      requirements: ["Application form", "Technical proposal", "Financial capability proof", "Application fee"],
    },
    {
      name: "Exploration License",
      duration: "3 years (renewable twice)",
      area: "Up to 200 km²",
      description: "Permits detailed exploration activities including drilling, sampling, and feasibility studies.",
      requirements: [
        "Reconnaissance permit (if applicable)",
        "Detailed work program",
        "Environmental impact assessment",
        "Financial statements",
        "Technical expertise proof",
      ],
    },
    {
      name: "Small Scale Mining Lease",
      duration: "5 years (renewable)",
      area: "Up to 3 km²",
      description: "Authorizes small-scale mining operations with limited production capacity.",
      requirements: [
        "Exploration license",
        "Mining plan",
        "Environmental management plan",
        "Community development agreement",
        "Financial guarantee",
      ],
    },
    {
      name: "Mining Lease",
      duration: "25 years (renewable)",
      area: "No limit",
      description: "Grants rights for large-scale commercial mining operations.",
      requirements: [
        "Exploration license",
        "Feasibility study",
        "Environmental impact assessment",
        "Mining plan",
        "Reclamation plan",
        "Financial guarantee",
        "Community development agreement",
      ],
    },
    {
      name: "Quarry Lease",
      duration: "5 years (renewable)",
      area: "Up to 5 km²",
      description: "Permits extraction of construction materials and industrial minerals.",
      requirements: [
        "Application form",
        "Site plan",
        "Environmental management plan",
        "Proof of land ownership/consent",
      ],
    },
  ]

  const regulations = [
    {
      title: "Environmental Compliance",
      items: [
        "Conduct Environmental Impact Assessment (EIA) before commencing operations",
        "Implement approved Environmental Management Plan (EMP)",
        "Regular environmental monitoring and reporting",
        "Proper waste management and disposal procedures",
        "Mine closure and reclamation planning",
      ],
    },
    {
      title: "Safety Standards",
      items: [
        "Comply with Mines Safety Regulations",
        "Provide personal protective equipment (PPE) to all workers",
        "Conduct regular safety training and drills",
        "Maintain accident and incident records",
        "Implement emergency response procedures",
      ],
    },
    {
      title: "Reporting Requirements",
      items: [
        "Submit quarterly production reports",
        "Annual financial statements and audit reports",
        "Environmental monitoring reports",
        "Employment and training statistics",
        "Royalty and tax payments documentation",
      ],
    },
    {
      title: "Community Relations",
      items: [
        "Develop and implement Community Development Agreement (CDA)",
        "Engage in meaningful consultation with host communities",
        "Provide employment opportunities to local residents",
        "Support community infrastructure and social programs",
        "Establish grievance redress mechanisms",
      ],
    },
  ]

  const documents = [
    {
      title: "Nigerian Minerals and Mining Act 2007",
      description: "Comprehensive legal framework governing mineral resource development",
      size: "2.4 MB",
      type: "PDF",
    },
    {
      title: "Mining Regulations 2011",
      description: "Detailed regulations implementing the Minerals and Mining Act",
      size: "1.8 MB",
      type: "PDF",
    },
    {
      title: "Environmental Guidelines for Mining",
      description: "Standards and procedures for environmental management in mining",
      size: "3.1 MB",
      type: "PDF",
    },
    {
      title: "Artisanal Mining Guidelines",
      description: "Framework for regulating small-scale and artisanal mining operations",
      size: "1.2 MB",
      type: "PDF",
    },
    {
      title: "Mining Cadastre Application Forms",
      description: "Official forms for various mining license applications",
      size: "850 KB",
      type: "ZIP",
    },
    {
      title: "Royalty and Tax Guidelines",
      description: "Information on royalty rates, taxes, and payment procedures",
      size: "1.5 MB",
      type: "PDF",
    },
  ]

  const faqs = [
    {
      question: "How long does it take to process a mining license application?",
      answer:
        "Processing times vary depending on the license type. Reconnaissance permits typically take 30-45 days, exploration licenses 60-90 days, and mining leases 90-120 days. Complete applications with all required documentation are processed faster.",
    },
    {
      question: "What are the royalty rates for different minerals?",
      answer:
        "Royalty rates vary by mineral type: Precious metals (gold, silver) - 3%, Base metals - 3%, Industrial minerals - 2%, Construction materials - 1%. Rates are calculated on the value of minerals extracted.",
    },
    {
      question: "Can foreign investors apply for mining licenses in Nigeria?",
      answer:
        "Yes, foreign investors can apply for mining licenses. However, they must register a Nigerian company and comply with all regulatory requirements. Joint ventures with Nigerian partners are encouraged.",
    },
    {
      question: "What environmental standards must mining operations meet?",
      answer:
        "All mining operations must conduct Environmental Impact Assessments, implement approved Environmental Management Plans, conduct regular monitoring, and comply with the National Environmental Standards and Regulations Enforcement Agency (NESREA) guidelines.",
    },
    {
      question: "Are there restrictions on the export of minerals?",
      answer:
        "Nigeria encourages value addition and local processing. While mineral exports are permitted, operators must comply with export regulations and may be required to process certain percentages locally. Export permits are required for some mineral types.",
    },
    {
      question: "What support is available for artisanal and small-scale miners?",
      answer:
        "The Ministry provides technical assistance, training programs, access to financing through the Solid Minerals Development Fund, and support for formalization and cooperative formation. Designated mining clusters are established for artisanal miners.",
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-16 lg:py-20">
          <div className="absolute inset-0 bg-[url('/legal-documents-mining-regulations.jpg')] opacity-10 bg-cover bg-center" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground mb-4">
                <Scale className="h-4 w-4" />
                Regulatory Framework
              </div>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Resources & Regulations
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Comprehensive information on mining licenses, regulations, and compliance requirements for operating in
                Nigeria's mining sector.
              </p>
            </div>
          </div>
        </section>

        {/* License Types */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                Mining License Types
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Choose the appropriate license for your mining operations
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:gap-8">
              {licenseTypes.map((license) => (
                <Card key={license.name} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <CardTitle className="text-xl mb-2">{license.name}</CardTitle>
                        <p className="text-sm text-muted-foreground leading-relaxed">{license.description}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <Badge variant="secondary">{license.duration}</Badge>
                        <Badge variant="outline">{license.area}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3">Requirements:</h4>
                      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {license.requirements.map((req, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Regulations */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Shield className="h-8 w-8 text-primary" />
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Compliance Requirements
                </h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Key regulations and standards for mining operations in Nigeria
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {regulations.map((regulation) => (
                <Card key={regulation.title}>
                  <CardHeader>
                    <CardTitle className="text-lg">{regulation.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {regulation.items.map((item, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                          <AlertCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Documents */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
                <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Downloadable Resources
                </h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Access official documents, forms, and guidelines
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {documents.map((doc) => (
                <Card key={doc.title} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-foreground mb-1 line-clamp-2">{doc.title}</h3>
                        <p className="text-xs text-muted-foreground mb-3 leading-relaxed line-clamp-2">
                          {doc.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {doc.type}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{doc.size}</span>
                          </div>
                          <Button size="sm" variant="ghost" className="h-8 px-2">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Common questions about mining regulations and licensing
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Card className="overflow-hidden bg-primary text-primary-foreground">
              <CardContent className="p-12 text-center">
                <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                  Need Assistance with Licensing?
                </h2>
                <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                  Our team is ready to guide you through the licensing process and answer your questions about mining
                  regulations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                  >
                    <Link href="/investment">View Investment Opportunities</Link>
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
