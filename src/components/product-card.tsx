"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ShoppingBag } from "lucide-react"

export interface Product {
    id: string
    category: string
    name: string
    price: number
    image: string
    badge?: "New Bloom" | "Bestseller"
    description: string
    relatedIds: string[]
}

interface ProductCardProps {
    product: Product
    onOpenModal: (product: Product) => void
}

export function ProductCard({ product, onOpenModal }: ProductCardProps) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            whileHover={{ y: -8 }}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition-all hover:shadow-xl"
            onClick={() => onOpenModal(product)}
        >
            {/* Badge */}
            {product.badge && (
                <div className="absolute left-3 top-3 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-rose-600 shadow-sm backdrop-blur-sm">
                    {product.badge === "New Bloom" ? "🌱 New Bloom" : "⭐ Bestseller"}
                </div>
            )}

            {/* Image */}
            <div className="relative aspect-square w-full bg-rose-50">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
            </div>

            {/* Content */}
            <div className="p-5 pb-16">
                <h3 className="font-display text-lg font-bold text-stone-800">{product.name}</h3>
                <p className="mt-1 font-sans text-stone-500">${product.price.toFixed(2)}</p>
            </div>

            {/* Add to Cart Slide Up */}
            <div className="absolute bottom-0 left-0 right-0 translate-y-full bg-pink-400 p-4 transition-transform duration-300 group-hover:translate-y-0">
                <button
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-bold text-pink-500 shadow-sm hover:bg-rose-50"
                    onClick={(e) => {
                        e.stopPropagation()
                        console.log("Added to cart:", product.name)
                    }}
                >
                    <ShoppingBag size={18} />
                    Add to Basket
                </button>
            </div>
        </motion.div>
    )
}
