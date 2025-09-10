import React from 'react';

const AboutBackground = () => {
    return (
        <div
            className="min-h-screen font-satoshi bg-no-repeat bg-cover bg-center relative"
            style={{
                backgroundImage: "url(https://i.ibb.co.com/qLgpY8d6/38911602b79c1dd1258af83c17aadf8eba6cadfb.png)",
            }}
        >

            <div className=" absolute bg-black/50  bg-[linear-gradient(0deg,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.4)_100%) backdrop-blur-[3.5px] inset-0 z-0"></div>
            <div className="max-w-[1440px]  md:py-[100px] py-[px] px-4  md:px-8 lg:px-0 mx-auto relative z-20">
                <div>
                    <div className="flex justify-center items-center  ">
                        <button className="bg-white text-[#3A7BFF] h-[27px]  flex gap-[4px] items-center text-[12px] p-[9px_23px] rounded-[33px] font-semibold lg:mt-5 md:mt-20 sm:mt-20 mt-20 mb-4">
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
                            About Us
                        </button>
                    </div>


                    {/* Heading */}
                    <h1 className="text-3xl md:text-4xl lg:text-[56px] font-bold text-white text-center">
                        Helping Those Who Serve Others <br />
                        Retire with Confidence
                    </h1>

                    {/* Description */}
                    <p className=" text-center md:text-lg lg:text-[18px] text-white py-[30px]">
                        We understand your dedication to public service and your need for a secure financial future. <br />
                        Let us help you navigate the unique challenges of public sector retirement planning.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex justify-center items-center w-full h-full">
                            <button className="btn btn-ghost bg-[#28A745] text-white p-[4px_4px_4px_24px] lg:text-[18px] font-extralight rounded-[57px] gap-[10px] h-[60px] flex items-center justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Public Sector Specialists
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

                    {/* Feature Buttons */}

                    <div className=' py-[32px] flex justify-center'>
                        <div className=" text-white rounded-[12px] border border-white/40 bg-white/10 backdrop-blur-[8.5px] p-[16px] w-[344px] flex flex-col items-center">



                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M23.2467 3.87207H15.6019C15.1861 3.87207 14.8486 4.2091 14.8486 4.62535V6.14691C14.8486 6.5627 15.1861 6.9002 15.6019 6.9002H18.8311L12.2236 13.5072L9.42234 10.706C8.83078 10.1149 7.87219 10.1149 7.28063 10.706L0.220781 17.7668C-0.0735938 18.0607 -0.0735938 18.5379 0.220781 18.8318L1.29656 19.908C1.59047 20.2019 2.06766 20.2019 2.36156 19.908L8.35172 13.9179L11.1525 16.7191C11.744 17.3108 12.7027 17.311 13.2942 16.7191L20.9719 9.04145V12.2707C20.9719 12.6864 21.3089 13.0239 21.7252 13.0239H23.2467C23.663 13.0239 24 12.6864 24 12.2707V4.62535C24 4.2091 23.663 3.87207 23.2467 3.87207Z" fill="white" />
                            </svg>

                            <p className=' text-[20px] py-[8px]'>Guided by one principle</p>
                            <p className=' text-center text-[14px]'>Those who serve deserve advisors who understand their unique needs</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutBackground;