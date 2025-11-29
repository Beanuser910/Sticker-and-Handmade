"use client"

import { PawPrint, Instagram, Twitter, Facebook } from "lucide-react"

export function Footer() {
    return (
        <footer className="bg-white pt-16 pb-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                    <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                            <PawPrint size={20} fill="currentColor" />
                        </div>
                        <span className="font-display text-xl font-bold text-rose-900">
                            Bear & Bloom
                        </span>
                    </div>

                    <div className="flex gap-8 text-stone-500">
                        <a href="#" className="hover:text-rose-600">Shop</a>
                        <a href="#" className="hover:text-rose-600">About Us</a>
                        <a href="#" className="hover:text-rose-600">Shipping</a>
                        <a href="#" className="hover:text-rose-600">Contact</a>
                    </div>

                    <div className="flex gap-4">
                        <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100">
                            <Instagram size={20} />
                        </a>
                        <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100">
                            <Twitter size={20} />
                        </a>
                        <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-colors hover:bg-rose-100">
                            <Facebook size={20} />
                        </a>
                    </div>
                </div>

                <div className="mt-12 border-t border-stone-100 pt-8 text-center text-sm text-stone-400">
                    <p>© 2024 Bear & Bloom. Handmade with love.</p>
                </div>
            </div>
        </footer>
    )
}
