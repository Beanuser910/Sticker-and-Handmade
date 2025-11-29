"use client"

import { motion } from "framer-motion"
import { ShoppingBag, Search, Menu, PawPrint } from "lucide-react"

interface NavigationProps {
    activeCategory: string
    setActiveCategory: (category: string) => void
}

const categories = [
    { id: "all", label: "All" },
    { id: "stickers", label: "Stickers" },
    { id: "plushies", label: "Plushies" },
    { id: "stationery", label: "Stationery" },
    { id: "bundles", label: "Bundles" },
]

export function Navigation({ activeCategory, setActiveCategory }: NavigationProps) {
    return (
        <nav className="sticky top-4 z-50 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-full border border-white/40 bg-white/70 shadow-lg backdrop-blur-md">
                <div className="flex h-16 items-center justify-between px-6">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                            <PawPrint size={20} fill="currentColor" />
                        </div>
                        <span className="hidden font-display text-xl font-bold text-rose-900 sm:block">
                            Bear & Bloom
                        </span>
                    </div>

                    {/* Desktop Categories */}
                    <div className="hidden md:block">
                        <div className="flex items-center gap-1 rounded-full bg-white/50 p-1 shadow-inner">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeCategory === category.id
                                            ? "text-white"
                                            : "text-stone-600 hover:text-rose-600"
                                        }`}
                                >
                                    {activeCategory === category.id && (
                                        <motion.div
                                            layoutId="activeTab"
                                            className="absolute inset-0 rounded-full bg-pink-400 shadow-sm"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                    <span className="relative z-10">{category.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-stone-600 shadow-sm transition-transform hover:scale-105 hover:text-rose-600">
                            <Search size={20} />
                        </button>
                        <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-rose-900 text-white shadow-md transition-transform hover:scale-105 hover:bg-rose-800">
                            <ShoppingBag size={20} />
                            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-pink-400 text-xs font-bold text-white ring-2 ring-white">
                                3
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}
