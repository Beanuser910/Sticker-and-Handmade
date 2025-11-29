"use client"

import { ArrowRight } from "lucide-react"

export function BundleSection() {
    return (
        <section className="mx-auto my-24 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[3rem] bg-rose-900 px-6 py-16 text-center shadow-2xl sm:px-12 lg:px-24">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -left-10 -top-10 h-64 w-64 rounded-full bg-pink-400 blur-3xl" />
                    <div className="absolute -bottom-10 -right-10 h-64 w-64 rounded-full bg-pink-400 blur-3xl" />
                </div>

                <div className="relative z-10">
                    <span className="mb-4 inline-block rounded-full bg-pink-500 px-4 py-1.5 text-sm font-bold text-white shadow-sm">
                        ✨ Limited Edition Bundle
                    </span>
                    <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
                        The "Picnic Date" Set
                    </h2>
                    <p className="mt-4 text-lg text-rose-100">
                        Get the full experience! Includes 1 Plushie, 1 Sticker Pack, and 1 Keyring.
                    </p>

                    <div className="mt-12 flex flex-col items-center justify-center gap-8 lg:flex-row">
                        {/* Items */}
                        <div className="flex flex-wrap justify-center items-center gap-4">
                            <div className="h-32 w-32 rotate-[-6deg] rounded-2xl bg-white p-2 shadow-lg transition-transform hover:rotate-0">
                                <div className="relative h-full w-full overflow-hidden rounded-xl bg-rose-50 flex items-center justify-center text-4xl">
                                    🧸
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-white">+</span>
                            <div className="h-32 w-32 rotate-[6deg] rounded-2xl bg-white p-2 shadow-lg transition-transform hover:rotate-0">
                                <div className="relative h-full w-full overflow-hidden rounded-xl bg-rose-50 flex items-center justify-center text-4xl">
                                    📑
                                </div>
                            </div>
                            <span className="text-2xl font-bold text-white">+</span>
                            <div className="h-32 w-32 rotate-[-3deg] rounded-2xl bg-white p-2 shadow-lg transition-transform hover:rotate-0">
                                <div className="relative h-full w-full overflow-hidden rounded-xl bg-rose-50 flex items-center justify-center text-4xl">
                                    🔑
                                </div>
                            </div>
                        </div>

                        <div className="hidden h-24 w-px bg-white/20 lg:block" />

                        <div className="text-center lg:text-left">
                            <p className="text-lg font-medium text-rose-200 line-through">$45.00</p>
                            <p className="font-display text-5xl font-bold text-white">$38.25</p>
                            <button className="mt-6 flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-rose-900 shadow-lg transition-transform hover:scale-105 hover:bg-rose-50">
                                Buy Bundle & Save 15%
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
