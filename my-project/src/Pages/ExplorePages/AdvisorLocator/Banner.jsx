import React from 'react';

const Banner = () => {
  return (
    <div>
      <div
        className="min-h-screen font-satoshi bg-no-repeat bg-cover bg-center relative"
        style={{
          backgroundImage: "url(https://i.ibb.co.com/0j2LsQsQ/dfc6604cfa468dc33d826882d12d1d13d016421e.png)",
        }}
      >
        {/* Overlay */}
        <div className="absolute bg-white/5 backdrop-blur-[3.5px] inset-0 z-0"></div>

        {/* Content */}
        <div className="max-w-[1440px] py-40 sm:py-40 md:py-40 lg:py-[139px] px-4 md:px-8  lg:px-0 mx-auto relative z-20">
          {/* Subtitle / Button */}
          <div className="flex justify-center items-center w-full">
            <button className="rounded-[33px] px-5 py-2 h-auto bg-white gap-2 text-[12px] font-semibold flex items-center shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="11"
                height="11"
                viewBox="0 0 11 11"
                fill="none"
              >
                <circle
                  cx="5.5"
                  cy="5.5"
                  r="3.5"
                  fill="white"
                  stroke="url(#paint0_radial_6324_81)"
                  strokeWidth="3"
                />
                <defs>
                  <radialGradient
                    id="paint0_radial_6324_81"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(5.5 5.5) rotate(90) scale(6)"
                  >
                    <stop offset="0.446052" stopColor="#3A7BFF" />
                    <stop offset="1" stopColor="white" />
                  </radialGradient>
                </defs>
              </svg>
              Advisor Locator
            </button>
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[56px] mt-5 text-center text-white max-w-full md:max-w-2xl lg:w-full font-semibold mx-auto">
            Find Your PublicServ Financial Guide
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-[18px] text-center text-white py-5 mx-auto">
            Specialized Expertise for Your Unique Benefits
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 lg:gap-[24px] mt-6">
            <div className="w-full sm:w-auto rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] text-white p-4 sm:p-6 text-center">
              <img src="../../../public/logo1.svg" alt="Benefits Audit" className="mx-auto" />
              <h2 className="mt-2 text-lg sm:text-[20px]">Benefits Audit</h2>
            </div>

            <div className="w-full sm:w-auto rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] text-white p-4 sm:p-6 text-center">
              <img src="../../../public/logo1.svg" alt="Save in Taxes" className="mx-auto" />
              <h2 className="mt-2 text-lg sm:text-[20px]">Save in Taxes</h2>
            </div>

            <div className="w-full sm:w-auto rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] text-white p-4 sm:p-6 text-center">
              <img src="../../../public/logo1.svg" alt="Architects" className="mx-auto" />
              <h2 className="mt-2 text-lg sm:text-[20px]">Architects For The Public Sector</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
