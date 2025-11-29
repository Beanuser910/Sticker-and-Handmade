"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function HeroSection() {
    return (
        <section className="relative h-[85vh] w-full overflow-hidden rounded-b-[3rem] bg-rose-50">
            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover opacity-30"
                >
                    <source src="/7274364662199.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-r from-rose-50/90 via-rose-50/60 to-transparent" />
            </div>

            <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 sm:px-6 lg:flex-row lg:justify-between lg:px-8">
                {/* Left Content */}
                <div className="max-w-2xl text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="mb-4 inline-block rounded-full bg-white/80 px-4 py-1.5 text-sm font-semibold text-rose-600 shadow-sm backdrop-blur-sm">
                            🌸 Spring Collection is Here!
                        </span>
                        <h1 className="font-display text-5xl font-bold leading-tight text-rose-900 sm:text-6xl lg:text-7xl">
                            Softest Hugs & <br />
                            <span className="text-pink-400">Prettiest Peels</span>
                        </h1>
                        <p className="mt-6 text-lg text-stone-600 lg:text-xl">
                            Welcome to our picnic in the pink tulip garden. Discover handmade stickers and plushies made with love and magic.
                        </p>
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
                            <button className="rounded-full bg-rose-900 px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-rose-800 hover:shadow-xl">
                                Shop Collection
                            </button>
                            <button className="rounded-full bg-white px-8 py-4 text-lg font-bold text-rose-900 shadow-md transition-transform hover:scale-105 hover:bg-rose-50">
                                View Lookbook
                            </button>
                        </div>
                    </motion.div>
                </div>

                {/* Right Image */}
                <div className="mt-12 lg:mt-0">
                    <motion.div
                        className="relative h-[400px] w-[400px] sm:h-[500px] sm:w-[500px]"
                        animate={{ y: [0, -20, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Number.POSITIVE_INFINITY,
                            ease: "easeInOut",
                        }}
                    >
                        <Image
                            src="/bear-tulip.png"
                            alt="Bear holding a tulip"
                            fill
                            className="object-contain drop-shadow-2xl"
                            priority
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
