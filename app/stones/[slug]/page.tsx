import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, Layers, Sparkles, TrendingUp, ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"

// Stone data
const stonesData: Record<string, any> = {
  emerald: {
    name: "Emerald",
    scientificName: "Beryl (Be₃Al₂Si₆O₁₈)",
    category: "Precious",
    color: "Green",
    image: "/natural-emerald-gemstone.jpg",
    locations: ["Kaduna State", "Nasarawa State"],
    description:
      "Nigerian emeralds are renowned for their deep green coloration and exceptional clarity. Found primarily in pegmatite deposits, these gemstones rival the quality of emeralds from Colombia and Zambia.",
    properties: {
      hardness: "7.5-8 (Mohs scale)",
      crystalSystem: "Hexagonal",
      specificGravity: "2.67-2.78",
      refractiveIndex: "1.577-1.583",
    },
    geology:
      "Emeralds in Nigeria are found in pegmatite veins within the basement complex rocks. The green color is caused by trace amounts of chromium and vanadium. Major deposits occur in the Precambrian rocks of the Nigerian Shield.",
    mining:
      "Both artisanal and small-scale mining operations extract emeralds from alluvial deposits and primary pegmatite sources. Modern exploration techniques have identified significant reserves suitable for commercial exploitation.",
    uses: [
      "High-end jewelry and luxury accessories",
      "Investment-grade gemstones",
      "Collector specimens",
      "Cultural and ceremonial ornaments",
    ],
    marketValue:
      "Nigerian emeralds command premium prices in international markets, with high-quality specimens valued at $500-$5,000 per carat depending on clarity, color intensity, and size.",
  },
  sapphire: {
    name: "Sapphire",
    scientificName: "Corundum (Al₂O₃)",
    category: "Precious",
    color: "Blue",
    image: "/natural-sapphire-gemstone.jpg",
    locations: ["Plateau State", "Kaduna State"],
    description:
      "Blue sapphires of exceptional clarity and color saturation are found in Nigeria's alluvial deposits. These gemstones exhibit the characteristic cornflower blue color highly prized in international markets.",
    properties: {
      hardness: "9 (Mohs scale)",
      crystalSystem: "Trigonal",
      specificGravity: "3.98-4.06",
      refractiveIndex: "1.762-1.770",
    },
    geology:
      "Nigerian sapphires occur in alluvial deposits derived from weathered metamorphic rocks. The blue color results from iron and titanium impurities within the corundum crystal structure.",
    mining:
      "Sapphires are primarily recovered through alluvial mining techniques, with miners working river beds and ancient stream channels. Mechanized operations are increasingly being deployed in high-yield areas.",
    uses: [
      "Fine jewelry including engagement rings",
      "Luxury watches and timepieces",
      "Investment gemstones",
      "Industrial applications (synthetic varieties)",
    ],
    marketValue:
      "High-quality Nigerian sapphires range from $400-$3,000 per carat, with exceptional stones commanding significantly higher prices in international auctions.",
  },
  tourmaline: {
    name: "Tourmaline",
    scientificName: "Complex Borosilicate",
    category: "Semi-Precious",
    color: "Multi-colored",
    image: "/natural-tourmaline-gemstone.jpg",
    locations: ["Oyo State", "Kwara State", "Nasarawa State"],
    description:
      "Nigeria produces vibrant tourmalines in a spectacular array of colors including pink, green, blue, and the highly sought-after watermelon variety. The diversity and quality of Nigerian tourmalines are recognized globally.",
    properties: {
      hardness: "7-7.5 (Mohs scale)",
      crystalSystem: "Trigonal",
      specificGravity: "3.02-3.26",
      refractiveIndex: "1.624-1.644",
    },
    geology:
      "Tourmalines form in pegmatite veins and metamorphic rocks rich in boron. The wide color range results from varying chemical compositions, with different trace elements producing distinct hues.",
    mining:
      "Tourmaline mining involves both open-pit and underground methods, with significant production from pegmatite quarries. Artisanal miners also recover specimens from weathered deposits.",
    uses: [
      "Designer jewelry and fashion accessories",
      "Collector specimens",
      "Metaphysical and healing applications",
      "Decorative objects and carvings",
    ],
    marketValue:
      "Nigerian tourmalines are valued at $50-$500 per carat depending on color, clarity, and size. Rare bi-color and tri-color specimens command premium prices.",
  },
  aquamarine: {
    name: "Aquamarine",
    scientificName: "Beryl (Be₃Al₂Si₆O₁₈)",
    category: "Semi-Precious",
    color: "Blue-Green",
    image: "/natural-aquamarine-gemstone-crystal.jpg",
    locations: ["Oyo State", "Plateau State"],
    description:
      "Clear blue-green aquamarine crystals from Nigeria's pegmatite formations display excellent transparency and the characteristic sea-blue color that gives this gemstone its name.",
    properties: {
      hardness: "7.5-8 (Mohs scale)",
      crystalSystem: "Hexagonal",
      specificGravity: "2.68-2.74",
      refractiveIndex: "1.577-1.583",
    },
    geology:
      "Aquamarine occurs in pegmatite veins associated with granite intrusions. The blue color is caused by iron impurities within the beryl crystal structure.",
    mining:
      "Extraction primarily occurs through pegmatite mining operations, with both mechanized and artisanal methods employed depending on deposit accessibility and scale.",
    uses: [
      "Jewelry including rings, pendants, and earrings",
      "Collector specimens",
      "Birthstone jewelry (March)",
      "Decorative carvings",
    ],
    marketValue:
      "Nigerian aquamarine ranges from $30-$300 per carat, with larger, deeply colored stones achieving higher valuations in the gemstone market.",
  },
  topaz: {
    name: "Topaz",
    scientificName: "Al₂SiO₄(F,OH)₂",
    category: "Semi-Precious",
    color: "Yellow, Blue",
    image: "/natural-topaz-gemstone-crystal.jpg",
    locations: ["Plateau State", "Bauchi State"],
    description:
      "Imperial topaz and blue topaz varieties from Nigeria exhibit excellent transparency and vibrant colors. These gemstones are highly valued for their brilliance and durability.",
    properties: {
      hardness: "8 (Mohs scale)",
      crystalSystem: "Orthorhombic",
      specificGravity: "3.49-3.57",
      refractiveIndex: "1.609-1.643",
    },
    geology:
      "Topaz forms in fluorine-rich pegmatites and high-temperature veins. Color variations result from trace element substitutions and natural irradiation processes.",
    mining:
      "Topaz is extracted from pegmatite deposits and alluvial concentrations. Modern mining operations employ selective extraction techniques to preserve crystal quality.",
    uses: [
      "Fine jewelry and engagement rings",
      "Birthstone jewelry (November)",
      "Investment gemstones",
      "Collector specimens",
    ],
    marketValue:
      "Imperial topaz commands $100-$1,000 per carat, while blue topaz ranges from $10-$100 per carat depending on color intensity and clarity.",
  },
  garnet: {
    name: "Garnet",
    scientificName: "Silicate Mineral Group",
    category: "Semi-Precious",
    color: "Red, Orange",
    image: "/natural-garnet-gemstone-crystal.jpg",
    locations: ["Kaduna State", "Kano State"],
    description:
      "Nigerian garnets, particularly pyrope and almandine varieties, display rich red coloration and excellent transparency. These gemstones are valued for their deep, saturated hues and durability.",
    properties: {
      hardness: "7-7.5 (Mohs scale)",
      crystalSystem: "Cubic",
      specificGravity: "3.5-4.3",
      refractiveIndex: "1.73-1.89",
    },
    geology:
      "Garnets form in metamorphic rocks and pegmatites under high pressure and temperature conditions. The red color in pyrope garnets is caused by chromium and iron content.",
    mining:
      "Garnet extraction occurs through both alluvial mining and pegmatite quarrying. The gemstones are often recovered as byproducts of other mining operations.",
    uses: [
      "Fine jewelry and gemstone settings",
      "Collector specimens",
      "Abrasive materials for industrial use",
      "Decorative and ornamental objects",
    ],
    marketValue:
      "Nigerian garnets range from $20-$200 per carat depending on color intensity, clarity, and size. Deep red specimens command premium prices.",
  },
  amethyst: {
    name: "Amethyst",
    scientificName: "Quartz (SiO₂)",
    category: "Semi-Precious",
    color: "Purple",
    image: "/natural-amethyst-gemstone-crystal.jpg",
    locations: ["Cross River State", "Taraba State"],
    description:
      "Deep purple amethyst crystals from Nigeria's volcanic rock formations display excellent clarity and vibrant coloration. These gemstones are among the most popular varieties of quartz.",
    properties: {
      hardness: "7 (Mohs scale)",
      crystalSystem: "Trigonal",
      specificGravity: "2.65",
      refractiveIndex: "1.544-1.553",
    },
    geology:
      "Amethyst forms in geodes and cavities within volcanic rocks. The purple color results from iron impurities and natural irradiation within the quartz crystal lattice.",
    mining:
      "Amethyst is extracted from geode deposits and volcanic formations through careful excavation techniques. Both artisanal and commercial mining operations are active.",
    uses: [
      "Jewelry including rings, pendants, and bracelets",
      "Decorative geodes and crystal specimens",
      "Birthstone jewelry (February)",
      "Metaphysical and healing applications",
    ],
    marketValue:
      "Nigerian amethyst ranges from $5-$50 per carat for commercial quality, with exceptional specimens and geodes commanding higher prices among collectors.",
  },
  citrine: {
    name: "Citrine",
    scientificName: "Quartz (SiO₂)",
    category: "Semi-Precious",
    color: "Yellow, Orange",
    image: "/natural-citrine-gemstone-crystal.jpg",
    locations: ["Nasarawa State", "Plateau State"],
    description:
      "Natural citrine with golden yellow to orange hues is found in Nigeria's quartz deposits. These gemstones are prized for their warm coloration and excellent transparency.",
    properties: {
      hardness: "7 (Mohs scale)",
      crystalSystem: "Trigonal",
      specificGravity: "2.65",
      refractiveIndex: "1.544-1.553",
    },
    geology:
      "Citrine forms in quartz veins and pegmatites, with color resulting from iron impurities and natural heat treatment within the earth. Natural citrine is relatively rare.",
    mining:
      "Citrine is recovered from quartz deposits and pegmatite formations through both artisanal and mechanized mining methods.",
    uses: [
      "Jewelry including rings and pendants",
      "Decorative crystal specimens",
      "Birthstone jewelry (November)",
      "Collector specimens",
    ],
    marketValue:
      "Natural Nigerian citrine ranges from $10-$100 per carat, with deeply colored specimens commanding premium prices in the gemstone market.",
  },
  zircon: {
    name: "Zircon",
    scientificName: "ZrSiO₄",
    category: "Semi-Precious",
    color: "Various",
    image: "/natural-zircon-gemstone-crystal.jpg",
    locations: ["Plateau State", "Bauchi State"],
    description:
      "High-quality zircon in blue, yellow, and colorless varieties is found in Nigeria's alluvial and pegmatite deposits. These gemstones are valued for their brilliance and fire.",
    properties: {
      hardness: "6.5-7.5 (Mohs scale)",
      crystalSystem: "Tetragonal",
      specificGravity: "4.6-4.7",
      refractiveIndex: "1.923-1.984",
    },
    geology:
      "Zircon forms in igneous rocks and pegmatites, with color variations resulting from trace element content and natural irradiation. It is a primary source of zirconium.",
    mining:
      "Zircon is extracted from alluvial deposits and pegmatite quarries. The gemstone is often recovered as a byproduct of other mining operations.",
    uses: [
      "Fine jewelry and gemstone settings",
      "Diamond simulant applications",
      "Industrial zirconium production",
      "Collector specimens",
    ],
    marketValue:
      "Nigerian zircon ranges from $15-$150 per carat depending on color, clarity, and size. Blue zircon commands premium prices.",
  },
  spinel: {
    name: "Spinel",
    scientificName: "MgAl₂O₄",
    category: "Semi-Precious",
    color: "Red, Pink, Blue",
    image: "/natural-spinel-gemstone-crystal.jpg",
    locations: ["Kaduna State"],
    description:
      "Rare spinel crystals with vibrant colors and excellent clarity are found in Nigeria's metamorphic rocks. These gemstones are increasingly recognized as valuable alternatives to rubies and sapphires.",
    properties: {
      hardness: "8 (Mohs scale)",
      crystalSystem: "Cubic",
      specificGravity: "3.58-3.61",
      refractiveIndex: "1.712-1.736",
    },
    geology:
      "Spinel forms in metamorphic rocks and pegmatites under high-temperature conditions. Color variations result from different trace element compositions.",
    mining:
      "Spinel extraction occurs through pegmatite mining and alluvial recovery. The gemstone is often found in association with corundum deposits.",
    uses: [
      "Fine jewelry and luxury gemstone settings",
      "Collector specimens",
      "Investment gemstones",
      "Decorative objects",
    ],
    marketValue:
      "Nigerian spinel ranges from $50-$500 per carat depending on color, clarity, and size. Fine red and pink specimens command premium prices.",
  },
  beryl: {
    name: "Beryl",
    scientificName: "Be₃Al₂Si₆O₁₈",
    category: "Semi-Precious",
    color: "Various",
    image: "/natural-beryl-gemstone-crystal.jpg",
    locations: ["Nasarawa State", "Oyo State"],
    description:
      "Various beryl varieties including heliodor and morganite are found in Nigeria's pegmatite formations. These gemstones display excellent transparency and a wide range of colors.",
    properties: {
      hardness: "7.5-8 (Mohs scale)",
      crystalSystem: "Hexagonal",
      specificGravity: "2.63-2.91",
      refractiveIndex: "1.577-1.602",
    },
    geology:
      "Beryl forms in pegmatites and granitic rocks. Different trace elements produce the various color varieties: chromium for green, iron for blue, manganese for pink.",
    mining:
      "Beryl is extracted from pegmatite deposits through both artisanal and commercial mining operations. Careful extraction preserves crystal quality.",
    uses: [
      "Fine jewelry and gemstone settings",
      "Collector specimens",
      "Industrial beryllium production",
      "Decorative crystal objects",
    ],
    marketValue:
      "Nigerian beryl varieties range from $20-$300 per carat depending on type, color, and clarity. Rare varieties command higher prices.",
  },
  kunzite: {
    name: "Kunzite",
    scientificName: "Spodumene (LiAlSi₂O₆)",
    category: "Semi-Precious",
    color: "Pink, Lilac",
    image: "/natural-kunzite-gemstone-crystal.jpg",
    locations: ["Nasarawa State"],
    description:
      "Delicate pink to lilac kunzite crystals with pleochroism are found in Nigeria's pegmatite formations. These gemstones are prized by collectors for their unique color and optical properties.",
    properties: {
      hardness: "6.5-7 (Mohs scale)",
      crystalSystem: "Monoclinic",
      specificGravity: "3.13-3.20",
      refractiveIndex: "1.660-1.676",
    },
    geology:
      "Kunzite forms in lithium-rich pegmatites. The pink color results from manganese impurities, and the gemstone exhibits strong pleochroism with color changing based on viewing angle.",
    mining:
      "Kunzite is extracted from pegmatite deposits through careful mining techniques. The gemstone is relatively rare and found in limited locations.",
    uses: [
      "Fine jewelry and designer pieces",
      "Collector specimens",
      "Metaphysical applications",
      "Decorative crystal objects",
    ],
    marketValue:
      "Nigerian kunzite ranges from $30-$200 per carat depending on color intensity, clarity, and size. Fine specimens command premium prices among collectors.",
  },
}

export default function StonePage({ params }: { params: { slug: string } }) {
  const stone = stonesData[params.slug]

  if (!stone) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Breadcrumb */}
        <section className="border-b border-border bg-muted/30 py-4">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/stones" className="hover:text-foreground transition-colors">
                Precious Stones
              </Link>
              <span>/</span>
              <span className="text-foreground">{stone.name}</span>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Image */}
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={stone.image || "/placeholder.svg"}
                  alt={stone.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Info */}
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="secondary" className="text-sm">
                    {stone.category}
                  </Badge>
                  <Badge variant="outline" className="text-sm">
                    {stone.color}
                  </Badge>
                </div>
                <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-3">
                  {stone.name}
                </h1>
                <p className="text-lg text-muted-foreground italic mb-6">{stone.scientificName}</p>
                <p className="text-lg text-foreground leading-relaxed mb-8">{stone.description}</p>

                <div className="flex flex-col gap-4 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-foreground mb-1">Primary Locations</div>
                      <div className="text-sm text-muted-foreground">{stone.locations.join(", ")}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/investment">Investment Opportunities</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/resources">Mining Regulations</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* Properties Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {/* Physical Properties */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Layers className="h-5 w-5 text-primary" />
                    <CardTitle>Physical Properties</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <dl className="space-y-3">
                    {Object.entries(stone.properties).map(([key, value]) => (
                      <div key={key}>
                        <dt className="text-sm font-medium text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, " $1").trim()}
                        </dt>
                        <dd className="text-sm text-foreground mt-1">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>

              {/* Uses */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <CardTitle>Common Uses</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {stone.uses.map((use: string, index: number) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{use}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Market Value */}
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <CardTitle>Market Value</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground leading-relaxed">{stone.marketValue}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Detailed Information */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <div>
                <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground mb-4">
                  Geological Formation
                </h2>
                <p className="text-foreground leading-relaxed">{stone.geology}</p>
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground mb-4">Mining Operations</h2>
                <p className="text-foreground leading-relaxed">{stone.mining}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section className="border-t border-border py-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <Button asChild variant="outline">
                <Link href="/stones">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Gallery
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/investment">
                  Explore Investment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}

// Generate static params for the stones
export function generateStaticParams() {
  return Object.keys(stonesData).map((slug) => ({
    slug,
  }))
}
