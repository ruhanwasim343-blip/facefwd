import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
export default function Hero4() {
  return (
    <>
      <section className="relative w-full h-full bg-[url('/assets/telephone.jpg')] bg-cover bg-center bg-no-repeat">

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-purple-800/80"></div>

        {/* Content */}
        <div className="relative z-10 flex justify-center items-center text-white px-3 sm:px-4">
          <div className="grid grid-cols-12 gap-6 sm:gap-8 lg:gap-12 py-12 sm:py-16 lg:py-24  max-w-7xl mx-auto px-6">

            {/* LEFT SIDE */}
            <div className="col-span-12 lg:col-span-6 space-y-4 text-center lg:text-left">

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Get In Touch
              </h1>

              <p className="text-xs sm:text-sm leading-relaxed">
                Please fill out the form below and we will get
                <span className="block">right back to you!</span>
              </p>

              {/* Email */}
              <div className="flex justify-center lg:justify-start items-center gap-2 mt-4">
                <img className="w-4 h-4 sm:w-5 sm:h-5" src="/assets/envelope.svg" alt="" />
                <p className="text-[11px] sm:text-xs break-all">
                  info@facefwd.ai
                </p>
              </div>

              {/* Phone */}
              <div className="flex justify-center lg:justify-start items-center gap-2">
                <img className="w-4 h-4 sm:w-5 sm:h-5" src="/assets/phone-call.svg" alt="" />
                <p className="text-[11px] sm:text-xs">
                  +1 234 567 8901
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center lg:justify-start gap-3 mt-5">
                <img className="w-8 h-8 sm:w-10 sm:h-10" src="/assets/Group 72.svg" alt="" />
                <img className="w-8 h-8 sm:w-10 sm:h-10" src="/assets/Group 73.svg" alt="" />
                <img className="w-8 h-8 sm:w-10 sm:h-10" src="/assets/Group 74.svg" alt="" />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-span-12 lg:col-span-6">
              <div className="flex justify-center items-center">

                <Card className="w-full max-w-md bg-[#2A0E3F]/70 shadow-[0_0_40px_#CB7BFC66] backdrop-blur-xl py-6 sm:py-8 lg:py-12 px-4 sm:px-6">

                  <CardContent className="space-y-4">

                    {/* Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <Input
                        placeholder="Your Full Name*"
                        className="bg-white/20 backdrop-blur-lg border-none text-white placeholder:text-white/40 px-3 py-4 sm:py-6 rounded-lg text-sm"
                      />
                      <Input
                        placeholder="Your Email*"
                        className="bg-white/20 backdrop-blur-lg border-none text-white placeholder:text-white/40 px-3 py-4 sm:py-6 rounded-lg text-sm"
                      />
                    </div>

                    {/* Textarea */}
                    <Textarea
                      placeholder="Your Message*"
                      className="bg-white/20 backdrop-blur-lg border-none text-white pt-3 placeholder:text-white/40 min-h-[100px] sm:min-h-[120px] resize-none rounded-lg text-sm"
                    />

                    {/* Button */}
                    <div className="flex justify-center">
                      <Button
                        variant="purple"
                        className="w-full sm:w-auto px-6 sm:px-12 py-3 text-sm sm:text-base"
                      >
                        Submit
                      </Button>
                    </div>

                  </CardContent>
                </Card>

              </div>
            </div>

          </div>
        </div>
      </section>

    </>
  )
}
