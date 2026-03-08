import React from 'react'
import Autoplay from "embla-carousel-autoplay"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from "@/components/ui/carousel"

export default function Abouthero5() {
    return (
        <>
            <div className="w-full h-auto bg-[url('/assets/porfolio-bgimage.jpg')] bg-cover bg-center bg-no-repeat">

                <div>
                    <h1 className="text-black text-4xl font-bold text-center pt-12">Portfolio</h1>
                </div>

                {/* Desktop Grid */}
                <div className="hidden sm:flex gap-4 px-6 py-12">
                    <div>
                        <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" />
                    </div>
                    <div>
                        <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" />
                    </div>
                    <div>
                        <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" />
                    </div>
                    <div>
                        <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" />
                    </div>
                </div>

                {/* mobile carousel */}
                <div className="sm:hidden px-6 py-12">
                    <Carousel
                        plugins={[
                            Autoplay({
                                delay: 2000,
                                stopOnInteraction: false,
                            }),
                        ]}
                        opts={{
                            loop: true,
                            align: "start",
                        }}
                    >
                        <CarouselContent className="">
                            <CarouselItem className="pl-4 basis-1/2">
                                <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" className="w-full h-auto" />
                            </CarouselItem>
                            <CarouselItem className="pl-4 basis-1/2">
                                <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" className="w-full h-auto" />
                            </CarouselItem>
                            <CarouselItem className="pl-4 basis-1/2">
                                <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" className="w-full h-auto" />
                            </CarouselItem>
                            <CarouselItem className="pl-4 basis-1/2">
                                <img src="/assets/medium-shot-woman-posing-outdoors.png" alt="" className="w-full h-auto" />
                            </CarouselItem>
                        </CarouselContent>
                    </Carousel>
                </div>
            </div>
        </>
    )
}
