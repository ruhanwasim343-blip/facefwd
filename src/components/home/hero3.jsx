import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
export default function Hero3() {
    return (
        <>
            <div className="relative overflow-hidden">

                {/* Left Background Image */}
                <img
                    src="/assets/Ellipse 19.png"
                    alt=""
                    className="absolute left-0 top-1/2 -translate-y-1/2 -z-10"
                />

                {/* Right Background Image */}
                <img
                    src="/assets/Ellipse 20.png"
                    alt=""
                    className="absolute right-0 top-1/2 -translate-y-1/2 -z-10"
                />

                <div className="grid grid-cols-1 md:grid-cols-12 max-w-7xl mx-auto px-4 md:px-6 pb-20 pt-20 md:pt-24 gap-8">

                    {/* Left Content */}
                    <div className="col-span-1 md:col-span-5 my-auto text-center md:text-left">

                        <h1 className="text-xl sm:text-2xl md:text-4xl font-bold leading-tight">
                            For Influencers to Focus on
                            <span className="block">what Truly Matters</span>
                        </h1>

                        <p className="text-[#827F8D] text-sm md:text-md mt-4">
                            Unlock new revenue streams and reach a diverse range of producers,
                            brands, and content creators, leading to more collaboration
                            opportunities and increased visibility.
                        </p>

                        <div className="flex justify-center md:justify-start">
                            <Button variant="purple" className="mt-4 px-8 md:px-12 py-3 md:py-4">
                                Learn More
                            </Button>
                        </div>

                    </div>

                    {/* Cards Section */}
                    <div className="col-span-1 md:col-span-7 flex flex-col md:flex-row gap-6 justify-center items-center">

                        {/* Left Card */}
                        <Card className="bg-white border-0 shadow-sm rounded-xl p-4 text-center max-w-xs w-full">
                            <CardHeader className="flex flex-col items-center gap-4">
                                <img src="/assets/pen.svg" alt="" className="w-10 h-10" />

                                <CardTitle className="text-md font-semibold">
                                    Simple Management<span className="block">and Workflow</span>
                                </CardTitle>
                            </CardHeader>

                            <CardContent>
                                <p className="text-[#827F8D] text-sm">
                                    The platform handles the entire collaboration process, from finding the right talent to negotiating contract terms, managing category exclusions, and obtaining final project approvals. This allows influencers to focus on true content creation without administrative burdens.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Right Cards */}
                        <div className="flex flex-col gap-6 items-center w-full">

                            <Card className="bg-white border-0 shadow-sm rounded-xl p-4 text-center max-w-xs w-full">
                                <CardHeader className="flex flex-col items-center gap-4">
                                    <img src="/assets/key.svg" alt="" className="w-10 h-10" />

                                    <CardTitle className="text-md font-semibold">
                                        Enhanced Control and<span className="block">Flexibility</span>
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    <p className="text-[#827F8D] text-sm">
                                        Influencers can set specific category exclusions to maintain control over the types of projects and brands they associate with, ensuring alignment with their personal brand and values.
                                    </p>
                                </CardContent>
                            </Card>

                            <Card className="bg-white border-0 shadow-sm rounded-xl p-4 text-center max-w-xs w-full">
                                <CardHeader className="flex flex-col items-center gap-4">
                                    <img src="/assets/camera.svg" alt="" className="w-10 h-10" />

                                    <CardTitle className="text-md font-semibold">
                                        Expanded Opportunities <span className="block">and Revenue Streams</span>
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    <p className="text-[#827F8D] text-sm">
                                        By licensing their likeness for digital content creation, influencers can unlock new revenue streams beyond traditional social media engagements and endorsements.
                                    </p>
                                </CardContent>
                            </Card>

                        </div>

                    </div>

                </div>
            </div>

            <section>
                <div>
                    <div className="w-full h-90 bg-[url('/assets/bg-image-crossbanner.jpg')] bg-cover bg-center bg-no-repeat">
                        <div className="relative w-full h-72 flex justify-center items-center pb-24">

                            <img
                                src="/assets/crossimage-purple.png"
                                alt=""
                                className="w-full relative z-10"
                            />

                            <img
                                src="/assets/crossimage-blue.png"
                                alt=""
                                className="w-full absolute"
                            />

                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-12 max-w-7xl mx-auto px-6 gap-8 py-20">

                        {/* Text Section — Comes first on mobile */}
                        <div className="md:col-span-5 my-auto order-1 md:order-2">

                            <h1 className="text-2xl md:text-3xl font-bold leading-tight text-center md:text-end">
                                For Brands to Create Content<span className="block">that Drives Revenue while Lowering</span>Costs
                            </h1>

                            <p className="text-[#827F8D] text-xs md:text-md mt-4 text-center md:text-end">
                                Find the perfect real life spokesperson for your brand,
                                <span className="block">and create your own content using their voice and</span>
                                likeness.
                            </p>

                            <div className="flex justify-center md:justify-end mt-4">
                                <Button variant="purple" className="px-6">Learn More</Button>
                            </div>

                        </div>

                        {/* Cards Section — Moves below text on mobile */}
                        <div className="md:col-span-7 flex flex-col md:flex-row gap-6 justify-center items-center order-2 md:order-1">

                            {/* Card Stack Wrapper */}
                            <div className="flex flex-col gap-6 items-center w-full">

                                <Card className="bg-white border-0 shadow-sm rounded-xl p-4 text-center max-w-xs w-full">
                                    <CardHeader className="flex flex-col items-center gap-4">
                                        <img src="/assets/people.svg" alt="" className="w-10 h-10" />

                                        <CardTitle className="text-md font-semibold">
                                            Access to a Diverse Pool<span className="block">of Talent</span>
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <p className="text-[#827F8D] text-sm">
                                            Brands can easily discover and connect with a diverse range of influencers and media talent, ensuring they find the perfect match for their campaigns.
                                        </p>
                                    </CardContent>
                                </Card>

                                <Card className="bg-white border-0 shadow-sm rounded-xl p-4 text-center max-w-xs w-full">
                                    <CardHeader className="flex flex-col items-center gap-4">
                                        <img src="/assets/thumbsup.svg" alt="" className="w-10 h-10" />

                                        <CardTitle className="text-md font-semibold">
                                            Cost-Effective Solutions
                                        </CardTitle>
                                    </CardHeader>

                                    <CardContent>
                                        <p className="text-[#827F8D] text-sm">
                                            The platform offers cost-effective solutions for digital content creation, reducing the need for extensive production resources and expenses.
                                        </p>
                                    </CardContent>
                                </Card>

                            </div>

                            {/* Left Card */}
                            <Card className="bg-white border-0 shadow-sm rounded-xl p-4 text-center max-w-xs w-full">
                                <CardHeader className="flex flex-col items-center gap-4">
                                    <img src="/assets/networksignals.svg" alt="" className="w-10 h-10" />

                                    <CardTitle className="text-md font-semibold">
                                        Enhanced Reach and <span className="block">Engagement</span>
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    <p className="text-[#827F8D] text-sm">
                                        By partnering with influencers who have established audiences, brands can amplify their reach and engagement, driving greater awareness and impact for their campaigns.
                                    </p>
                                </CardContent>
                            </Card>

                        </div>

                    </div>

                </div>
            </section>

        </>
    )
}
