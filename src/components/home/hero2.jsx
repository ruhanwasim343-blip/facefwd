import React from 'react'

export default function Hero2() {
    return (
        <div>
            <section className='bg-[#171D3A] h-full max-w-7xl mx-auto px-12 py-24 '>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

                    {/* Left Side */}
                    <div className="lg:col-span-6 text-white">

                        <h1 className=" text-center lg:text-left text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-b from-white to-white/80 bg-clip-text text-transparent">
                            About Us
                        </h1>

                        <p className="text-center lg:text-left text-sm md:text-base mt-5 leading-relaxed">
                            At facefwd.ai, we are passionate about pushing the boundaries of creativity and technology. We believe that every face tells a story, and every story deserves to be told in innovative ways. That is why we have created a unique online marketplace where creators and brands can connect to bring AI-generated content to life. Our mission is simple: to revolutionize the way content is created by harnessing the power of artificial intelligence and the talent of real individuals. We aim to provide a platform where influencers and content creators can lend their likeness to be transformed into engaging promotional content.
                        </p>


                        <h2 className="mt-6 font-semibold text-sm md:text-base">
                            Why Choose Us?
                        </h2>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">

                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Diverse Talent Pool</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Streamlined Process</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Fair Compensation</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Grow Sales</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Lower Customer Acquisition Cost</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Increase Brand Engagement</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Stay on Budget</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <img src="/assets/package-star.svg" className="w-4 h-4" />
                                    <p className="text-sm">Cutting-Edge AI Technology</p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="lg:col-span-6 flex justify-center">
                        <img
                            src="/assets/womensmile.png"
                            alt="Woman smiling"
                            className="w-full max-w-sm md:max-w-md lg:max-w-lg h-auto object-cover"
                        />
                    </div>

                </div>


            </section>
        </div>
    )
}
