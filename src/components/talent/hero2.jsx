import React from 'react'

export default function Talenthero2() {
  return (
    <>
      <div className="h-full bg-[url('/assets/talent3rdbg.jpg')] bg-cover bg-center bg-no-repeat mt-42">
        {/* Content with semi-transparent background for readability */}
        <div className="flex flex-col items-center justify-center  px-4 py-16 bg-black/20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">Popular Categories</h1>
          <p className="text-white/90 text-center max-w-2xl mb-8">
            Explore our most sought-after influencer categories to find the perfect match for your brand.
          </p>

          <div className="flex flex-col md:flex-row gap-4 mt-5 justify-center items-center w-full flex-wrap">
            <div className="backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md text-center w-full md:w-auto">
              <p className="text-xs text-[#F0A0BB]">Age Group</p>
              <h1 className="text-lg font-semibold text-white">25-30 yrs</h1>
            </div>

            <div className="backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md text-center w-full md:w-auto">
              <p className="text-xs text-[#F0A0BB]">Gender</p>
              <h1 className="text-lg font-semibold text-white">Female</h1>
            </div>

            <div className="backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md text-center w-full md:w-auto">
              <p className="text-xs text-[#F0A0BB]">Location</p>
              <h1 className="text-lg font-semibold text-white">Chicago, US</h1>
            </div>

            <div className="backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md text-center w-full md:w-auto">
              <p className="text-xs text-[#F0A0BB]">Social Media Links</p>
              <h1 className="text-lg font-semibold text-white">25-30 yrs</h1>
            </div>

            <div className="backdrop-blur-lg bg-white/10 py-4 px-8 rounded-xl shadow-md text-center w-full md:w-auto">
              <p className="text-xs text-[#F0A0BB]">Type</p>
              <h1 className="text-lg font-semibold text-white">Influencers</h1>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}
