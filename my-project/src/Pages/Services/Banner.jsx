import React from 'react';

const Banner = () => {
    return (
        <div className=" font-satoshi">
            <div
                className="min-h-screen bg-no-repeat bg-cover bg-center relative"
                style={{
                    backgroundImage: "url(https://i.ibb.co.com/5WZ6wMWP/bg2.png)",
                }}
            >

                <div className=" absolute bg-black/58 backdrop-blur-[3.5px] inset-0 z-0"></div>
                <div className="max-w-[1440px] py-[80px]  md:py-[100px] lg:py-[139px] px-4 md:px-8 lg:px-0 mx-auto relative ">
                    <div>
                        {/* Subtitle */}
                        <button className=' btn btn-ghost rounded-[33px] gap-[4px] h-[27px] p-[9px_23px]  bg-[#fff]  text-[#0A2342] text-[12px] font-semibold'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 11 11" fill="none">
                                <circle cx="5.5" cy="5.5" r="3.5" fill="white" stroke="url(#paint0_radial_6324_81)" stroke-width="3" />
                                <defs>
                                    <radialGradient id="paint0_radial_6324_81" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(5.5 5.5) rotate(90) scale(6)">
                                        <stop offset="0.446052" stop-color="#3A7BFF" />
                                        <stop offset="1" stop-color="white" />
                                    </radialGradient>
                                </defs>
                            </svg>
                            Service
                        </button>

                        {/* Heading */}
                        <h1 className="text-[28px] sm:text-[28px] md:text-[42px] lg:text-[56px] mt-[8px] text-white max-w-full md:max-w-2xl lg:w-full font-bold font-Satoshi ">
                            Unlock the Secret Power of Your Pension. Without the Boring,
                            One-Size-Fits-All Investments.
                        </h1>

                        {/* Description */}
                        <p className=" md:text-lg lg:text-[18px] text-white py-[16px]">
                            Benefitmax Blueprinting™ taps into little-known state and institutional frameworks to
                            help you
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="btn btn-ghost bg-[#28A745]  text-white p-[4px_4px_4px_24px] rounded-[57px] gap-[10px] lg:text-[18px] font-extralight h-[60px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Claim Your Custom Benefit Analysis
                                <div className=' bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[52px] h-[52px] flex justify-center items-center rounded-[93px] p-[7px_7.07px_7px_6.93px'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M19.333 1.66699V15.0003C19.333 15.5523 18.885 16.0003 18.333 16.0003C17.781 16.0003 17.333 15.5523 17.333 15.0003V4.08171L1.70641 19.7083C1.51174 19.903 1.25571 20.0016 0.999706 20.0016C0.743706 20.0016 0.487667 19.9043 0.293 19.7083C-0.0976667 19.3177 -0.0976667 18.6843 0.293 18.2936L15.9196 2.66699H4.99971C4.44771 2.66699 3.99971 2.21899 3.99971 1.66699C3.99971 1.11499 4.44771 0.666992 4.99971 0.666992H18.333C18.4637 0.666992 18.5932 0.693799 18.7159 0.744466C18.9599 0.845799 19.1545 1.04047 19.2572 1.28581C19.3065 1.40714 19.333 1.53633 19.333 1.66699Z" fill="#28A745" />
                                    </svg>
                                </div>

                            </button>

                        </div>

                        {/* Feature Buttons */}
                        <div className="lg:grid lg:grid-cols-3 md:grid md:grid-cols-1 sm:grid sm:grid-cols-1 grid grid-cols-1 lg:gap-[24px]  mt-[32px] text-white">

                            <div className=' rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] p-[16px] '>
                                <img src="../../../public/bl.svg" alt="" />
                                <h1 className=' text-[20px] py-[8px]'>Institutional Protection Frameworks</h1>
                                <p className=' text-[14px]'>Comprehensive risk management</p>
                            </div>
                            <div className='lg:mt-[0px]  md:mt-[10px] sm:mt-[10px] mt-[10px] rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] p-[16px]'>
                                <img src="../../../public/bl2.svg" alt="" />
                                <h1 className=' text-[20px] py-[8px]'>Growth/Guard Solutions</h1>
                                <p className=' text-[14px]'>Balanced investment strategies</p>
                            </div>
                            <div className=' rounded-[12px] lg:mt-[0px] md:mt-[10px] sm:mt-[10px] mt-[10px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] p-[16px]'>
                                <img src="../../../public/bl3.svg" alt="" />
                                <h1 className=' text-[20px] py-[8px]'>Lifetime Income Architecture</h1>
                                <p className=' text-[14px]'>Sustainable retirement income</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;