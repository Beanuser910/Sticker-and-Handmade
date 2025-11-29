"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ProductCard, Product } from "@/components/product-card"
import { ProductModal } from "@/components/product-modal"
import { BundleSection } from "@/components/bundle-section"
import { Footer } from "@/components/footer"

// Mock Data
const PRODUCTS: Product[] = [
  {
    id: "1",
    category: "stickers",
    name: "Spring Picnic Sticker Sheet",
    price: 4.50,
    image: "/spring-picnic-stickers.png",
    badge: "New Bloom",
    description: "A waterproof sticker sheet featuring bears having a picnic, strawberries, and tulips. Perfect for journaling!",
    relatedIds: ["2", "3"]
  },
  {
    id: "2",
    category: "plushies",
    name: "Honey Bear Plushie",
    price: 24.00,
    image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    badge: "Bestseller",
    description: "Super soft, handmade crochet bear made with chenille yarn. Comes with a removable red scarf.",
    relatedIds: ["1", "4"]
  },
  {
    id: "3",
    category: "stationery",
    name: "Tulip Garden Notebook",
    price: 12.00,
    image: "/tulip-notebook.png",
    description: "A5 dotted notebook with 160gsm paper. No ghosting or bleeding! Gold foil details on cover.",
    relatedIds: ["1", "5"]
  },
  {
    id: "4",
    category: "stickers",
    name: "Cozy Reading Bear Sticker",
    price: 3.00,
    image: "/bear-reading-sticker.png",
    description: "Vinyl die-cut sticker. Weatherproof and durable. Cute bear reading a book.",
    relatedIds: ["3", "2"]
  },
  {
    id: "5",
    category: "stationery",
    name: "Pastel Washi Tape Set",
    price: 8.50,
    image: "https://i.etsystatic.com/13103566/r/il/8e2509/4263101526/il_1080xN.4263101526_fp49.jpg",
    description: "Set of 5 washi tapes in pastel pink, blue, and yellow shades. 15mm width.",
    relatedIds: ["3", "1"]
  },
  {
    id: "6",
    category: "plushies",
    name: "Strawberry Bunny",
    price: 28.00,
    image: "/strawberry-bunny.png",
    badge: "New Bloom",
    description: "Limited edition bunny plushie holding a strawberry. Very squishy!",
    relatedIds: ["2", "1"]
  },
  {
    id: "7",
    category: "bundles",
    name: "Ultimate Journaling Kit",
    price: 45.00,
    image: "/journaling-kit.png",
    description: "Everything you need to start journaling! Includes notebook, stickers, washi tape, and a pen.",
    relatedIds: ["1", "3"]
  },
  {
    id: "8",
    category: "stickers",
    name: "Flower Power Pack",
    price: 6.00,
    image: "/flower-stickers.png",
    description: "Pack of 10 floral stickers. Great for decorating water bottles and laptops.",
    relatedIds: ["5", "3"]
  }
]

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  const filteredProducts = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter(product => product.category === activeCategory)

  return (
    <main className="min-h-screen bg-rose-50/50">
      <Navigation activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <HeroSection />

      {/* Smart Garden Grid */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-rose-900 sm:text-4xl">
            Fresh from the Garden
          </h2>
          <p className="mt-4 text-stone-600">
            Handpicked favorites just for you.
          </p>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenModal={setSelectedProduct}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center text-stone-500">
            <p>No items found in this category yet! 🌸</p>
          </div>
        )}
      </section>

      <BundleSection />

      <Footer />

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        allProducts={PRODUCTS}
      />
    </main>
  )
}
