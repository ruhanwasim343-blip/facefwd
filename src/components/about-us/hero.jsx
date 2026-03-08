import React from 'react'
import { Button } from '../ui/button'

export default function Abouthero() {
    return (
        <>
            <div className="relative bg-[url('/assets/aboutusbgimage.jpg')] bg-cover bg-center bg-no-repeat w-full h-96">

                {/* Purple from sides */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-700/60 via-transparent to-purple-700/60"></div>

                {/* Strong white glow in center */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.6)_30%,transparent_150%)]"></div>

                {/* Bottom white blur */}
                <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-white/90 to-transparent blur-md"></div>

                {/* Content */}
                <div className="relative flex flex-col justify-center items-center pt-30 text-center">

                    <div className="w-20 h-20">
                        <img src="/assets/danelleeriscsson.svg" alt="" />
                    </div>

                    <h1 className="text-2xl font-bold [mask-image:linear-gradient(to_bottom,black_40%,transparent)]">
                        Danielle Ericson
                    </h1>

                    <div className="flex gap-6 mt-2">
                        <p className="flex items-center gap-2 text-[#827F8D] text-xs">
                            <img src="/assets/cake.svg" alt="" />
                            Female, 34 years old
                        </p>

                        <p className="flex items-center gap-2 text-[#827F8D] text-xs">
                            <img src="/assets/star.svg" alt="" />
                            4.5 (120 Reviews)
                        </p>
                    </div>

                    <div className="mt-4">
                        <Button variant="purple" className="px-20 md:px-36">
                            Book a Demo
                        </Button>
                    </div>

                </div>
            </div>

        
        </>
    )
}
