import React from 'react'
import { Button } from '../ui/button'

export default function Hero() {
    return (

        <div>

            {/* Background Section (Full Width) */}
            <div className="relative h-full bg-[url('/assets/workers.jpg')] pt-32 bg-cover bg-center bg-no-repeat pb-16">

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-purple-600/40 to-black/50"></div>
                {/* Main Responsive Container */}
                <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-42 flex flex-col items-center justify-center text-center gap-6">

                    <h1
                        className="text-white font-bold text-2xl md:text-4xl lg:text-5xl leading-tight
             `mask-[linear-gradient(to_top,black_40%)]`
             [-webkit-mask-image:linear-gradient(to_top,transparent,black_40%)]">
                        Create Winning Ads For Your
                        <span className="block">
                            Brand With the Perfect Influencer
                        </span>
                        For a Fraction of the Cost
                    </h1>

                    <p className="text-white text-xs space-y-1">
                        facefwd.ai is a marketplace solution designed for generative AI.
                        Find the perfect real life
                        <span className="block">
                            Influencer to speak about your brand, and create the content with AI
                        </span>
                    </p>
                    <Button variant='purple'>Learn More</Button>


                </div>
            </div>

        </div>

    )
}