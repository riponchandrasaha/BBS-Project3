import React from "react";

const Footerbuttom = () => {
  return (
    <div className="bg-[#001A3E] font-satoshi text-white">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center max-w-[1440px] mx-auto px-3 sm:px-4 md:px-6 lg:px-10 xl:px-11 py-3 gap-4 text-xs sm:text-sm lg:text-base">
        
        {/* Left Section */}
        <div className="grid grid-cols-2 sm:flex sm:gap-6 gap-3 text-center md:text-left">
          <p className="cursor-pointer hover:underline">Terms of Use</p>
          <p className="cursor-pointer hover:underline">Privacy Policy</p>
        </div>

        {/* Center Section */}
        <div className="text-center md:text-left text-[10px] sm:text-xs md:text-sm lg:text-base">
          <p>© 2025 PublicServ Wealth Group. All rights reserved.</p>
        </div>

        {/* Right Section */}
        <div className="flex justify-center md:justify-end items-center gap-2 sm:gap-3">
          <img
            src="/Icons/en.svg.svg"
            alt="language"
            className="w-4 h-4 sm:w-5 sm:h-5"
          />
          <p className="text-xs sm:text-sm lg:text-base">English</p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="11"
            height="7"
            viewBox="0 0 11 7"
            fill="none"
            className="w-3 h-2 sm:w-4 sm:h-3"
          >
            <path
              d="M6.28583 5.91049L10.3935 1.80284C10.554 1.64231 10.6484 1.42513 10.6484 1.18906C10.6484 0.952985 10.554 0.735799 10.3935 0.57527C10.233 0.414742 10.0158 0.320312 9.77969 0.320312C9.54362 0.320312 9.32644 0.414742 9.16591 0.57527L5.65316 4.08802L2.14041 0.57527C1.97988 0.414742 1.7627 0.320312 1.52662 0.320312C1.29055 0.320312 1.07337 0.414741 0.912838 0.565827C0.733424 0.735799 0.648438 0.962428 0.648438 1.18906C0.648438 1.40624 0.733423 1.62343 0.893952 1.80284C1.97044 2.88877 4.76553 5.69331 4.95439 5.89161L4.97327 5.91049C5.31322 6.25044 5.94589 6.25044 6.28583 5.91049Z"
              fill="white"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Footerbuttom;
