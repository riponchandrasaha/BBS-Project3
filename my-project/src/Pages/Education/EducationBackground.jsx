import React from 'react';

const EducationBackground = () => {
    return (
        <div className=" ">
            <div
                className="min-h-screen font-satoshi bg-no-repeat bg-cover bg-center relative"
                style={{
                    backgroundImage: "url(https://i.ibb.co.com/p6bTk2xc/3d4d1159a1e30a611c54d6f70a08a83c221ef1a9.jpg)",
                }}
            >

                <div className=" absolute bg-black/51 backdrop-blur-[3.5px] inset-0 z-0"></div>
                <div className="max-w-[1440px] py-[80px]  md:py-[100px] lg:py-[139px] px-4 md:px-8 lg:px-0 mx-auto relative z-20">
                    <div className=''>
                        {/* Subtitle */}
                        <div className="flex justify-center items-center mb-[10px] w-full">
                            <button className="btn btn-ghost rounded-[33px] p-[9px_23px] h-[27px] bg-[#fff] gap-[4px] text-[12px] font-semibold flex items-center">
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
                                Teacher

                            </button>
                        </div>


                        {/* Heading */}
                        <div className="flex items-center justify-center">
                            <h1 className="text-3xl md:text-4xl lg:text-[56px] text-center text-white max-w-full md:max-w-2xl lg:w-full font-semibold">
                                Retirement Planning That Honors Your Dedication
                            </h1>
                        </div>


                        {/* Description */}
                        <p className="text-center flex items-center justify-center md:text-lg lg:text-[18px] text-white py-[20px]">
                            At PublicServ Wealth Group, we understand the dedication and unique financial landscape <br />
                            of educators. We specialize in wealth solutions designed exclusively for America's public servants, <br />
                            and we "Speak Your Financial Language".
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex items-center justify-center ">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="btn btn-ghost bg-[#28A745] lg:text-[18px] md:text-[15px] text-[12px] font-[500px] text-white p-[4px_4px_4px_24px] rounded-[57px] gap-[10px] h-[60px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                    Get Your Teacher-Specific Retirement Review
                                    <div className='bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[52px] h-[52px] flex justify-center items-center rounded-[93px] p-[7px_7.07px_7px_6.93px]'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M19.333 1.66699V15.0003C19.333 15.5523 18.885 16.0003 18.333 16.0003C17.781 16.0003 17.333 15.5523 17.333 15.0003V4.08171L1.70641 19.7083C1.51174 19.903 1.25571 20.0016 0.999706 20.0016C0.743706 20.0016 0.487667 19.9043 0.293 19.7083C-0.0976667 19.3177 -0.0976667 18.6843 0.293 18.2936L15.9196 2.66699H4.99971C4.44771 2.66699 3.99971 2.21899 3.99971 1.66699C3.99971 1.11499 4.44771 0.666992 4.99971 0.666992H18.333C18.4637 0.666992 18.5932 0.693799 18.7159 0.744466C18.9599 0.845799 19.1545 1.04047 19.2572 1.28581C19.3065 1.40714 19.333 1.53633 19.333 1.66699Z" fill="#28A745" />
                                        </svg>
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Feature Buttons */}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default EducationBackground;