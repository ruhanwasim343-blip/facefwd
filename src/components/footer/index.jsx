import React from "react";

export default function Footer() {
    return (
        <>
            <div className="relative w-full bg-[url('/assets/footerbg-image.jpg')] bg-cover bg-center bg-no-repeat pt-16">

                {/* Content */}
                <div className="relative z-10 flex justify-center">
                    <img className="w-40 h-40" src="/assets/footer.logo.png" alt="" />
                </div>
                <div className="mt-12 px-6 pb-6 text-center sm:flex sm:items-center sm:text-left">

                    <p className="sm:mr-auto font-semibold">
                        Copyright 2025 All Rights Reserved
                    </p>

                    <p className="mt-3 sm:mt-0 sm:ml-auto font-semibold">
                        Terms & Conditions - Privacy Policy
                    </p>

                </div>
            </div>
        </>
    );
}