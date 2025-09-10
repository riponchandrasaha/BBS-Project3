import React from "react";

const Mission = () => {
  return (
    <div className="max-w-[1440px] font-satoshi mx-auto px-4 sm:px-4 px-4 md:px-8 xl:px-0 gap-6 ">
      {/* Top Section */}
      <div className="flex flex-col xl:flex-row gap-[18px] mt-[85px]">
        {/* Left Content */}
        <div className="xl:w-[920px] space-y-2">
          <p className=" md:text-xl font-medium text-[#0A2342]">Mission</p>
          <h2 className="text-2xl md:text-3xl xl:text-[48px] leading-snug font-semibold">
            Why PublicServ Wealth Group Stands Apart, We're Not Wall Street, and
            That's a Good Thing
          </h2>
        </div>

        {/* Right Content */}
        <div className="xl:w-1/2 flex flex-col justify-end">
          <p className=" md:text-xl xl:text-[18px] leading-relaxed text-[#4A4C56]">
            At PublicServ Wealth Group, we do things differently. While Wall
            Street firms focus on profits and products, we're dedicated to
            something far more important – the people who dedicate their careers
            to serving our communities.
          </p>
        </div>
      </div>

      {/* Subheading */}
      <p className="text-xl md:text-2xl xl:text-[32px] my-[24px] font-semibold text-[#1E1E1E]">
        Here's what makes us different:
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid md:grid-cols-2 xl:grid xl:grid-cols-4 sm:grid sm:grid-cols-1 gap-6 mt-6">
        <div className="p-[16px] rounded-xl border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]">
          <h3 className="text-[21px] font-semibold ">
            Your Goals Guide Everything
          </h3>
          <p className="text-sm md:text-base xl:text-[18px] py-[16px] text-[#4A4C56]">
            We listen first, then build strategies around your needs.
          </p>
        </div>
        <div className="p-[16px] rounded-xl border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]">
          <h3 className="text-[21px] font-semibold ">
            Ethical Advice You Can Trust
          </h3>
          <p className="text-sm md:text-base xl:text-[18px] py-[16px] text-[#4A4C56]">
            No hidden agendas, just recommendations that put you first
          </p>
        </div>
        <div className="p-[16px] rounded-xl border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]">
          <h3 className="text-[21px] font-semibold  ">
            No Pressure, Just Solutions
          </h3>
          <p className="text-sm  xl:text-[18px] py-[16px] text-[#4A4C56]">
            We'll never push products that don't serve your best interests
          </p>
        </div>
        <div className="p-[16px] rounded-xl border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]">
          <h3 className="text-[21px] font-semibold  ">
            Public Sector Specialists
          </h3>
          <p className="text-sm  xl:text-[18px] py-[16px] text-[#4A4C56]">
            We speak your language and understand your unique benefits
          </p>
        </div>
      </div>

      {/* Closing Paragraph */}
      <p className=" md:text-xl xl:text-[18px] mt-[24px] leading-relaxed text-[#4A4C56]">
        Wall Street chases commissions. We chase what matters – your financial
        security and peace of mind. Let's create a plan that honors your service
        and safeguards your future.
      </p>

      {/* Image */}
      <img
        className="mt-[32px] xl:w-full rounded-xl object-cover"
        src="../../public/banner-1.png"
        alt="Mission background"
      />
    </div>
  );
};

export default Mission;
