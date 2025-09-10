import React from 'react';

const Banner = () => {
    return (
        <div
            className="min-h-screen font-satoshi bg-no-repeat bg-cover bg-center relative"
            style={{
                backgroundImage: "url(https://i.ibb.co.com/BVjKyRD3/360aedf13c511d7cfe926ee715ac6df71f89f1c9.png)",
            }}
        >

            <div className=" absolute bg-black/52 backdrop-blur-[3.5px] inset-0 z-0"></div>
            <div className="max-w-[1440px] py-[80px] md:py-[100px]  md:px-8  mx-auto relative z-20">
                <div>
                    <div className="flex justify-center items-center w-full mt-20 h-full">
                        <button className="bg-white text-black font-bold flex gap-[4px] items-center text-[12px] p-[9px_23px] rounded-[33px] ">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="10"
                                height="11"
                                viewBox="0 0 10 11"
                                fill="none"
                            >
                                <circle
                                    cx="5"
                                    cy="5.5"
                                    r="3.5"
                                    fill="white"
                                    stroke="url(#paint0_radial_6418_243)"
                                    strokeWidth="3"
                                />
                                <defs>
                                    <radialGradient
                                        id="paint0_radial_6418_243"
                                        cx="0"
                                        cy="0"
                                        r="1"
                                        gradientUnits="userSpaceOnUse"
                                        gradientTransform="translate(5 5.5) rotate(90) scale(6)"
                                    >
                                        <stop offset="0.446052" stopColor="#3A7BFF" />
                                        <stop offset="1" stopColor="white" />
                                    </radialGradient>
                                </defs>
                            </svg>
                            Reviews
                        </button>
                    </div>


                    {/* Heading */}
                    <h1 className="text-3xl md:text-4xl lg:text-[56px] font-bold text-white text-center">
                        GapGuardian Scans Your Plan for Hidden Risks in Minutes
                    </h1>

                    {/* Description */}
                    <p className=" text-center md:text-lg lg:text-[18px] text-white py-[30px]">
                        Most advisors miss critical gaps in pensions, taxes, and family protection. We don’t.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex justify-center items-center w-full h-full">
                            <button className="btn btn-ghost bg-[#28A745] text-white p-[4px_4px_4px_24px] rounded-[57px] gap-[10px] h-[56px] flex items-center justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Scan My Plan for Free
                                <div className="bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[52px] h-[52px] flex justify-center items-center rounded-[93px]">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <path
                                            d="M19.333 1.66699V15.0003C19.333 15.5523 18.885 16.0003 18.333 16.0003C17.781 16.0003 17.333 15.5523 17.333 15.0003V4.08171L1.70641 19.7083C1.51174 19.903 1.25571 20.0016 0.999706 20.0016C0.743706 20.0016 0.487667 19.9043 0.293 19.7083C-0.0976667 19.3177 -0.0976667 18.6843 0.293 18.2936L15.9196 2.66699H4.99971C4.44771 2.66699 3.99971 2.21899 3.99971 1.66699C3.99971 1.11499 4.44771 0.666992 4.99971 0.666992H18.333C18.4637 0.666992 18.5932 0.693799 18.7159 0.744466C18.9599 0.845799 19.1545 1.04047 19.2572 1.28581C19.3065 1.40714 19.333 1.53633 19.333 1.66699Z"
                                            fill="#28A745"
                                        />
                                    </svg>
                                </div>
                            </button>
                        </div>


                    </div>


                </div>
            </div>
        </div>
    );
};

export default Banner;