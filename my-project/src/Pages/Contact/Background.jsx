import React from "react";

const Background = () => {
  return (
    <div
      className="min-h-screen font-satoshi bg-no-repeat bg-cover bg-center relative"
      style={{
        backgroundImage: "url(https://i.ibb.co.com/3y3yzPPz/bg-4.png)",
      }}
    >
      {/* Overlay */}
      <div className="absolute bg-black/50 backdrop-blur-[3.5px] inset-0 z-0"></div>

      {/* Content */}
      <div className="max-w-[1440px] py-12 md:py-20 lg:py-[139px] px-4 md:px-8 lg:px-0 mx-auto relative z-20">
        {/* Subtitle */}
        <div className="flex justify-center items-center mb-4 py-6">
          <button className="btn btn-ghost rounded-[33px] px-4 py-2 h-auto bg-white text-[12px] font-semibold flex items-center gap-2">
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
            Contact Us
          </button>
        </div>

        {/* Heading */}
        <div className="flex items-center justify-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[56px] text-center text-white max-w-full md:max-w-2xl lg:w-full font-semibold">
            Ready to Build a Smarter Retirement?
          </h1>
        </div>

        {/* Description */}
        <p className="text-sm sm:text-base md:text-lg lg:text-[18px] text-center text-white py-5">
          At PublicServ Wealth Group, we understand the dedication and unique
          financial landscape of educators. We specialize in wealth solutions
          designed exclusively for America's public servants, and we "Speak Your
          Financial Language".
        </p>

        {/* CTA Boxes */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10 lg:gap-[24px]">
          <div className="rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] text-white p-4 sm:p-6 w-full sm:w-[260px] lg:w-auto">
            <img src="../../../public/lo1.svg" alt="" />
            <p className="py-2 text-lg lg:text-[20px]">Public Employees</p>
            <p className="text-sm lg:text-[14px]">
              See how we enhance your pension <br />
              with private-sector tools.
            </p>
          </div>

          <div className="rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] text-white p-4 sm:p-6 w-full sm:w-[260px] lg:w-auto">
            <img src="../../../public/lo2.svg" alt="" />
            <p className="py-2 text-lg lg:text-[20px]">Local Employees</p>
            <p className="text-sm lg:text-[14px]">
              Don't have a pension? Let's build <br />
              your safety net.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Background;
