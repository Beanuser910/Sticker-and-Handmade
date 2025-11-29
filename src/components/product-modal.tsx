"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, ShoppingBag, Heart } from "lucide-react"
import Image from "next/image"
import { Product } from "./product-card"

interface ProductModalProps {
    product: Product | null
    isOpen: boolean
    onClose: () => void
    allProducts: Product[]
}

export function ProductModal({ product, isOpen, onClose, allProducts }: ProductModalProps) {
    // Prevent scrolling when modal is open
    if (typeof window !== "undefined") {
        if (isOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "unset"
        }
    }

    if (!product) return null

    const relatedProducts = allProducts.filter((p) => product.relatedIds.includes(p.id))

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="pointer-events-auto relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl md:flex-row"
                        >
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 text-stone-500 transition-colors hover:bg-rose-100 hover:text-rose-600"
                            >
                                <X size={24} />
                            </button>

                            <div className="flex h-full w-full flex-col overflow-y-auto md:flex-row">
                                {/* Left: Image */}
                                <div className="relative h-64 w-full bg-rose-50 md:h-auto md:w-1/2">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Right: Details */}
                                <div className="flex w-full flex-col p-6 md:w-1/2 md:p-10">
                                    <div className="mb-auto">
                                        <div className="mb-3 flex items-center gap-2">
                                            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-rose-600">
                                                {product.category}
                                            </span>
                                            {product.badge && (
                                                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-yellow-600">
                                                    {product.badge}
                                                </span>
                                            )}
                                        </div>
                                        <h2 className="font-display text-3xl font-bold text-stone-800 md:text-4xl">{product.name}</h2>
                                        <p className="mt-2 text-2xl font-medium text-pink-500">${product.price.toFixed(2)}</p>
                                        <p className="mt-6 leading-relaxed text-stone-600">{product.description}</p>

                                        <div className="mt-8 flex gap-4">
                                            <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-rose-900 py-4 font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-rose-800">
                                                <ShoppingBag size={20} />
                                                Add to Cart
                                            </button>
                                            <button className="flex items-center justify-center rounded-full border-2 border-rose-100 p-4 text-rose-400 transition-colors hover:border-rose-200 hover:bg-rose-50">
                                                <Heart size={24} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Perfect Match Section */}
                                    {relatedProducts.length > 0 && (
                                        <div className="mt-12 border-t border-stone-100 pt-8">
                                            <h3 className="mb-4 font-display text-lg font-bold text-stone-800">
                                                Don't let this bear be lonely! <span className="text-pink-400">(Perfect Match)</span>
                                            </h3>
                                            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                                                {relatedProducts.map((related) => (
                                                    <div key={related.id} className="min-w-[140px] max-w-[140px] shrink-0 cursor-pointer rounded-xl border border-stone-100 p-3 transition-colors hover:border-pink-200">
                                                        <div className="relative mb-2 aspect-square w-full overflow-hidden rounded-lg bg-rose-50">
                                                            <Image
                                                                src={related.image}
                                                                alt={related.name}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                        <h4 className="truncate text-sm font-bold text-stone-800">{related.name}</h4>
                                                        <p className="text-xs text-pink-500">${related.price.toFixed(2)}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    )
}
