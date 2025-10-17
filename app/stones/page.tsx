"use client"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Gem, Search, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState, useMemo } from "react"

export default function StonesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedColor, setSelectedColor] = useState("All")

  const stones = [
    {
      name: "Emerald",
      scientificName: "Beryl (Be₃Al₂Si₆O₁₈)",
      location: "Kaduna, Nasarawa States",
      category: "Precious",
      color: "Green",
      image: "/natural-emerald-gemstone.jpg",
      description: "High-quality emeralds with deep green coloration found in pegmatite deposits.",
    },
    {
      name: "Sapphire",
      scientificName: "Corundum (Al₂O₃)",
      location: "Plateau, Kaduna States",
      category: "Precious",
      color: "Blue",
      image: "/natural-sapphire-gemstone.jpg",
      description: "Blue sapphires of exceptional clarity discovered in alluvial deposits.",
    },
    {
      name: "Tourmaline",
      scientificName: "Complex Borosilicate",
      location: "Oyo, Kwara, Nasarawa States",
      category: "Semi-Precious",
      color: "Multi-colored",
      image: "/natural-tourmaline-gemstone.jpg",
      description: "Vibrant tourmalines in various colors including pink, green, and watermelon varieties.",
    },
    {
      name: "Aquamarine",
      scientificName: "Beryl (Be₃Al₂Si₆O₁₈)",
      location: "Oyo, Plateau States",
      category: "Semi-Precious",
      color: "Blue-Green",
      image: "/natural-aquamarine-gemstone-crystal.jpg",
      description: "Clear blue-green aquamarine crystals from pegmatite formations.",
    },
    {
      name: "Topaz",
      scientificName: "Al₂SiO₄(F,OH)₂",
      location: "Plateau, Bauchi States",
      category: "Semi-Precious",
      color: "Yellow, Blue",
      image: "/natural-topaz-gemstone-crystal.jpg",
      description: "Imperial topaz and blue topaz varieties with excellent transparency.",
    },
    {
      name: "Garnet",
      scientificName: "Silicate Mineral Group",
      location: "Kaduna, Kano States",
      category: "Semi-Precious",
      color: "Red, Orange",
      image: "/natural-garnet-gemstone-crystal.jpg",
      description: "Pyrope and almandine garnets with rich red coloration.",
    },
    {
      name: "Amethyst",
      scientificName: "Quartz (SiO₂)",
      location: "Cross River, Taraba States",
      category: "Semi-Precious",
      color: "Purple",
      image: "/natural-amethyst-gemstone-crystal.jpg",
      description: "Deep purple amethyst crystals from volcanic rock formations.",
    },
    {
      name: "Citrine",
      scientificName: "Quartz (SiO₂)",
      location: "Nasarawa, Plateau States",
      category: "Semi-Precious",
      color: "Yellow, Orange",
      image: "/natural-citrine-gemstone-crystal.jpg",
      description: "Natural citrine with golden yellow to orange hues.",
    },
    {
      name: "Zircon",
      scientificName: "ZrSiO₄",
      location: "Plateau, Bauchi States",
      category: "Semi-Precious",
      color: "Various",
      image: "/natural-zircon-gemstone-crystal.jpg",
      description: "High-quality zircon in blue, yellow, and colorless varieties.",
    },
    {
      name: "Spinel",
      scientificName: "MgAl₂O₄",
      location: "Kaduna State",
      category: "Semi-Precious",
      color: "Red, Pink, Blue",
      image: "/natural-spinel-gemstone-crystal.jpg",
      description: "Rare spinel crystals with vibrant colors and excellent clarity.",
    },
    {
      name: "Beryl",
      scientificName: "Be₃Al₂Si₆O₁₈",
      location: "Nasarawa, Oyo States",
      category: "Semi-Precious",
      color: "Various",
      image: "/natural-beryl-gemstone-crystal.jpg",
      description: "Various beryl varieties including heliodor and morganite.",
    },
    {
      name: "Kunzite",
      scientificName: "Spodumene (LiAlSi₂O₆)",
      location: "Nasarawa State",
      category: "Semi-Precious",
      color: "Pink, Lilac",
      image: "/natural-kunzite-gemstone-crystal.jpg",
      description: "Delicate pink to lilac kunzite crystals with pleochroism.",
    },
  ]

  const categories = ["All", "Precious", "Semi-Precious"]
  const colors = ["All", "Green", "Blue", "Red", "Yellow", "Purple", "Multi-colored"]

  const filteredStones = useMemo(() => {
    return stones.filter((stone) => {
      const matchesSearch =
        stone.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stone.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stone.scientificName.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === "All" || stone.category === selectedCategory

      const matchesColor = selectedColor === "All" || stone.color.toLowerCase().includes(selectedColor.toLowerCase())

      return matchesSearch && matchesCategory && matchesColor
    })
  }, [searchQuery, selectedCategory, selectedColor])

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary py-16 lg:py-20">
          <div className="absolute inset-0 bg-[url('/abstract-gemstone-pattern-texture.jpg')] opacity-10 bg-cover bg-center" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-medium text-primary-foreground mb-4">
                <Gem className="h-4 w-4" />
                44 Precious Stone Types
              </div>
              <h1 className="font-serif text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl text-balance">
                Nigeria's Precious Stones Gallery
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                Explore the extraordinary diversity of gemstones and precious minerals found across Nigeria's geological
                landscape. From world-class emeralds to rare tourmalines.
              </p>
            </div>
          </div>
        </section>

        {/* Search and Filter Section */}
        <section className="border-b border-border bg-card py-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search precious stones..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
                <div className="flex gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={category === selectedCategory ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {colors.map((color) => (
                    <Button
                      key={color}
                      variant={color === selectedColor ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stones Grid */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {filteredStones.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No stones found matching your search criteria. Try adjusting your filters.
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground mb-6">
                  Showing {filteredStones.length} of {stones.length} stones
                </p>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {filteredStones.map((stone) => (
                    <Card key={stone.name} className="overflow-hidden group hover:shadow-lg transition-shadow">
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={stone.image || "/placeholder.svg"}
                          alt={stone.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 right-4">
                          <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
                            {stone.category}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-1">{stone.name}</h3>
                            <p className="text-xs text-muted-foreground italic">{stone.scientificName}</p>
                          </div>
                          <Badge variant="outline" className="ml-2">
                            {stone.color}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                          {stone.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                          <MapPin className="h-4 w-4 flex-shrink-0" />
                          <span className="line-clamp-1">{stone.location}</span>
                        </div>
                        <Button asChild variant="link" className="p-0 h-auto">
                          <Link href={`/stones/${stone.name.toLowerCase()}`}>
                            View Details
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Info Section */}
        <section className="bg-muted/30 py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl mb-6">
                About Nigeria's Gemstone Resources
              </h2>
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  Nigeria is blessed with an abundance of precious and semi-precious stones distributed across various
                  geological formations. The country's gemstone deposits are found primarily in the basement complex
                  rocks of the Precambrian age, which cover about 50% of Nigeria's land area.
                </p>
                <p className="mb-4">
                  Major gemstone-producing states include Kaduna, Plateau, Nasarawa, Oyo, Kwara, and Bauchi. These
                  regions host world-class deposits of emeralds, sapphires, tourmalines, and many other valuable
                  gemstones that meet international quality standards.
                </p>
                <p>
                  The Federal Ministry of Mines and Steel Development continues to support sustainable mining practices
                  and provides licensing frameworks for both artisanal and commercial gemstone operations across the
                  nation.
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
