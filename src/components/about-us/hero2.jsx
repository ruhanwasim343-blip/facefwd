import React from "react"
import Autoplay from "embla-carousel-autoplay"

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel"

export default function Abouthero2() {

    const items = Array(9).fill({
        price: "$100",
        text: "1 Instagram Story",
        icon: "/assets/insta.svg"
    })

    const tags = [
        "Female influencers",
        "Fitness influencers",
        "Fashion influencers",
        "Beauty influencers",
        "Lifestyle influencers",
        "Top influencers",
        "Sports influencers",
        "Amazon influencers",
        "Micro influencers"
    ]

    return (
        <>
            <div className="h-96">
                <div className="flex flex-col justify-center items-center pt-20">

                    {/* MOBILE CAROUSEL (below md only) */}
                    <div className="w-full md:hidden">
                        <Carousel
                            opts={{ loop: true }}
                            plugins={[
                                Autoplay({
                                    delay: 2000,
                                    stopOnInteraction: false,
                                }),
                            ]}
                            className="w-full"
                        >
                            <CarouselContent className="gap-2">

                                {tags.map((tag, i) => (
                                    <CarouselItem key={i} className="basis-auto">

                                        <div className="bg-[#F0A0BB4D] rounded-full py-2 px-4 w-fit">
                                            <p className="text-[#AD5C77] text-xs font-semibold whitespace-nowrap">
                                                {tag}
                                            </p>
                                        </div>

                                    </CarouselItem>
                                ))}

                            </CarouselContent>
                        </Carousel>
                    </div>


                    {/* DESKTOP DESIGN (md and above) */}
                    <div className="hidden md:flex flex-col items-center">

                        <div className="flex mt-6 gap-2 flex-wrap justify-center">
                            {tags.slice(0, 5).map((tag, i) => (
                                <div key={i} className="bg-[#F0A0BB4D] rounded-full py-2 px-4">
                                    <p className="text-[#AD5C77] text-xs font-semibold">
                                        {tag}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="flex mt-6 gap-2 flex-wrap justify-center">
                            {tags.slice(5).map((tag, i) => (
                                <div key={i} className="bg-[#F0A0BB4D] rounded-full py-2 px-4">
                                    <p className="text-[#AD5C77] text-xs font-semibold">
                                        {tag}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

                <div className="w-full py-10 overflow-hidden">

                    <Carousel
                        opts={{
                            align: "start",
                            loop: true,
                        }}
                        plugins={[
                            Autoplay({
                                delay: 2000,
                                stopOnInteraction: false,
                            }),
                        ]}
                        className="w-full"
                    >

                        <CarouselContent className="gap-4 py-2">

                            {items.concat(items).map((item, i) => (
                                <CarouselItem
                                    key={i}
                                    className="basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6"
                                >

                                    <div className="bg-white p-3 rounded-xl shadow-md border border-gray-100 text-center hover:shadow-lg transition">

                                        <img
                                            src={item.icon}
                                            alt="Instagram"
                                            className="mx-auto mb-2 h-8"
                                        />

                                        <h1 className="text-lg font-semibold">
                                            {item.price}
                                        </h1>

                                        <p className="text-[#F0A0BB] text-xs">
                                            {item.text}
                                        </p>

                                    </div>

                                </CarouselItem>
                            ))}

                        </CarouselContent>

                    </Carousel>

                </div>
            </div>


        </>
    )
}
