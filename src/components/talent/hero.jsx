import React from 'react'

export default function Talenthero() {
  return (
    <>
      <div className="relative h-screen mb-12">
        {/* Background Image */}
        <div className="absolute inset-0 bg-[url('/assets/3rdbg.jpg')] bg-cover bg-center bg-no-repeat" />

        {/* White Fade Effect at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/80 to-transparent" />

        {/* Content - Centered vertically */}
        <div className="relative z-10 flex flex-col  items-center pt-80 max-w-7xl mx-auto px-6">
          <div className="flex flex-col items-center">
            <h1 className='text-center text-3xl md:text-5xl text-black font-bold [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]'>
              Influencer Marketplace
            </h1>
            <p className='text-xs sm:text-sm text-[#827F8D] text-center mt-5 max-w-3xl'>
              Access our powerful influencer network of 160K+ vetted creators through our intuitive influencer search tool. Find the perfect influencers <span className='block'>for your brand across every category, and transform your campaigns with authentic voices that resonate with your audience.</span>
            </p>

            <div className="bg-gray-200 rounded-xl p-3 w-64 sm:w-80 md:w-96 lg:w-[500px] mt-4">
              <div className="flex justify-between items-start">
                <span className="text-gray-600">Search . . .</span>
                <img src="/assets/search-text.svg" alt="search" className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
