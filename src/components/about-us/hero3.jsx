import React from 'react'

export default function Abouthero3() {
    return (
        <>
            <div className='bg-[#171D3A] h-auto px-5 py-10'>
                <div className='flex flex-col justify-center items-center'>
                    <div className="[mask-image:linear-gradient(to_bottom,white_60%,transparent)] text-white text-3xl md:text-4xl font-bold">
                        <h1>Creator Snapshot</h1>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 mt-5 justify-center items-center w-full">
                        <div className=" backdrop-blur-lg bg-white/10 py-4 px-8  rounded-xl shadow-md inline-block text-center w-full md:w-auto">
                            <p className="text-xs text-[#F0A0BB]">Age Group</p>
                            <h1 className="text-lg font-semibold text-white">25-30 yrs</h1>
                        </div>

                        <div className=" backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md inline-block text-center w-full md:w-auto">
                            <p className="text-xs text-[#F0A0BB]">Gender</p>
                            <h1 className="text-lg font-semibold text-white">Female</h1>
                        </div>

                        <div className=" backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md inline-block text-center w-full md:w-auto">
                            <p className="text-xs text-[#F0A0BB]">Location</p>
                            <h1 className="text-lg font-semibold text-white">Chicago, US</h1>
                        </div>

                        <div className=" backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md inline-block text-center w-full md:w-auto">
                            <p className="text-xs text-[#F0A0BB]">Social Media Links</p>
                            <h1 className="text-lg font-semibold text-white">25-30 yrs</h1>
                        </div>

                        <div className=" backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md inline-block text-center w-full md:w-auto">
                            <p className="text-xs text-[#F0A0BB]">Type</p>
                            <h1 className="text-lg font-semibold text-white">Influencers</h1>
                        </div>
                    </div>

                </div>
            </div>

        </>
    )
}
