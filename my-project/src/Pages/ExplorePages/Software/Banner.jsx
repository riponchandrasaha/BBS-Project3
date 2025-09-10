import React from 'react';

const Banner = () => {
    return (
        <div className=" ">
            <div
                className="min-h-screen font-satoshi bg-no-repeat bg-cover bg-center relative"
                style={{
                    backgroundImage: "url(https://i.ibb.co.com/C328Ss16/16512478b9224e91bdcb162e6c5a17bcf826b885.png)",
                }}
            >

                <div className=" absolute bg-black/50 backdrop-blur-[3.5px] inset-0 z-0"></div>
                <div className="max-w-[1440px] py-[100px]  md:py-[10px] lg:py-[139px] px-4 md:px-8 lg:px-0 mx-auto relative z-20">
                    <div className=''>



                        {/* Heading */}
                        <div className="flex items-center justify-center mt-4">
                            <h1 className="text-3xl md:text-4xl lg:text-[56px] text-center text-[#fff] max-w-full md:max-w-2xl lg:w-full font-bold">
                                What's your score? Find Your
                                Hidden Benefits today
                            </h1>
                        </div>


                        {/* Description */}
                        <p className=" flex items-center text-center justify-center md:text-lg lg:text-[18px] mt-[12px] text-white ">
                            Discover the pension benefits you're entitled to but may never receive. Our exclusive analysis <br />
                            reveals hidden opportunities in your public service retirement plan.
                        </p>

                        <div className=' flex  text-white justify-center py-[24px] gap-[12px]'>
                            <div className='flex lg:items-center gap-[8px]'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
                                    <g clip-path="url(#clip0_6747_1420)">
                                        <path d="M16.0404 2.18688C15.805 1.9511 15.4231 1.95069 15.1877 2.18588L7.95357 9.40094L5.34351 6.56616C5.11798 6.32135 4.73666 6.30547 4.49145 6.53097C4.24641 6.7565 4.23073 7.138 4.45626 7.38304L7.49145 10.6793C7.54643 10.7391 7.61293 10.7871 7.68696 10.8205C7.76098 10.8539 7.841 10.872 7.9222 10.8737C7.9266 10.8739 7.93085 10.8739 7.93507 10.8739C8.09464 10.8738 8.24771 10.8106 8.36079 10.698L16.0392 3.03972C16.2752 2.80457 16.2756 2.42266 16.0404 2.18688Z" fill="#1AB80A" />
                                        <path d="M15.897 7.39697C15.5639 7.39697 15.294 7.66691 15.294 8C15.294 11.7463 12.2463 14.794 8.5 14.794C4.75387 14.794 1.70603 11.7463 1.70603 8C1.70603 4.25387 4.75387 1.20603 8.5 1.20603C8.83306 1.20603 9.10303 0.936094 9.10303 0.603031C9.10303 0.269938 8.83306 0 8.5 0C4.08875 0 0.5 3.58875 0.5 8C0.5 12.4111 4.08875 16 8.5 16C12.9111 16 16.5 12.4111 16.5 8C16.5 7.66694 16.2301 7.39697 15.897 7.39697Z" fill="#1AB80A" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_6747_1420">
                                            <rect width="16" height="16" fill="white" transform="translate(0.5)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                <p className='lg:text-[18px] md:text-[12px] sm:text-[12px] text-[12px]'>Free Analysis</p>
                            </div>
                            <div className='flex lg:items-center gap-[8px]'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
                                    <g clip-path="url(#clip0_6747_1420)">
                                        <path d="M16.0404 2.18688C15.805 1.9511 15.4231 1.95069 15.1877 2.18588L7.95357 9.40094L5.34351 6.56616C5.11798 6.32135 4.73666 6.30547 4.49145 6.53097C4.24641 6.7565 4.23073 7.138 4.45626 7.38304L7.49145 10.6793C7.54643 10.7391 7.61293 10.7871 7.68696 10.8205C7.76098 10.8539 7.841 10.872 7.9222 10.8737C7.9266 10.8739 7.93085 10.8739 7.93507 10.8739C8.09464 10.8738 8.24771 10.8106 8.36079 10.698L16.0392 3.03972C16.2752 2.80457 16.2756 2.42266 16.0404 2.18688Z" fill="#1AB80A" />
                                        <path d="M15.897 7.39697C15.5639 7.39697 15.294 7.66691 15.294 8C15.294 11.7463 12.2463 14.794 8.5 14.794C4.75387 14.794 1.70603 11.7463 1.70603 8C1.70603 4.25387 4.75387 1.20603 8.5 1.20603C8.83306 1.20603 9.10303 0.936094 9.10303 0.603031C9.10303 0.269938 8.83306 0 8.5 0C4.08875 0 0.5 3.58875 0.5 8C0.5 12.4111 4.08875 16 8.5 16C12.9111 16 16.5 12.4111 16.5 8C16.5 7.66694 16.2301 7.39697 15.897 7.39697Z" fill="#1AB80A" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_6747_1420">
                                            <rect width="16" height="16" fill="white" transform="translate(0.5)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                <p className='lg:text-[18px] md:text-[12px] sm:text-[12px] text-[12px]'>No Obligation</p>
                            </div>
                            <div className='flex lg:items-center gap-[8px]'>
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
                                    <g clip-path="url(#clip0_6747_1420)">
                                        <path d="M16.0404 2.18688C15.805 1.9511 15.4231 1.95069 15.1877 2.18588L7.95357 9.40094L5.34351 6.56616C5.11798 6.32135 4.73666 6.30547 4.49145 6.53097C4.24641 6.7565 4.23073 7.138 4.45626 7.38304L7.49145 10.6793C7.54643 10.7391 7.61293 10.7871 7.68696 10.8205C7.76098 10.8539 7.841 10.872 7.9222 10.8737C7.9266 10.8739 7.93085 10.8739 7.93507 10.8739C8.09464 10.8738 8.24771 10.8106 8.36079 10.698L16.0392 3.03972C16.2752 2.80457 16.2756 2.42266 16.0404 2.18688Z" fill="#1AB80A" />
                                        <path d="M15.897 7.39697C15.5639 7.39697 15.294 7.66691 15.294 8C15.294 11.7463 12.2463 14.794 8.5 14.794C4.75387 14.794 1.70603 11.7463 1.70603 8C1.70603 4.25387 4.75387 1.20603 8.5 1.20603C8.83306 1.20603 9.10303 0.936094 9.10303 0.603031C9.10303 0.269938 8.83306 0 8.5 0C4.08875 0 0.5 3.58875 0.5 8C0.5 12.4111 4.08875 16 8.5 16C12.9111 16 16.5 12.4111 16.5 8C16.5 7.66694 16.2301 7.39697 15.897 7.39697Z" fill="#1AB80A" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_6747_1420">
                                            <rect width="16" height="16" fill="white" transform="translate(0.5)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                <p className='lg:text-[18px] md:text-[12px] sm:text-[12px] text-[12px]'>Confidential</p>
                            </div>
                        </div>

                        {/* Feature Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="btn btn-ghost bg-[#28A745] text-[18px] text-white p-[4px_4px_4px_24px] rounded-[57px] lg:gap-[10px] h-[60px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Calculate My Gap Now
                                <div className="bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[52px] h-[52px] flex justify-center items-center rounded-[93px] p-[7px_7.07px_7px_6.93px]">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path
                                            d="M19.333 1.66699V15.0003C19.333 15.5523 18.885 16.0003 18.333 16.0003C17.781 16.0003 17.333 15.5523 17.333 15.0003V4.08171L1.70641 19.7083C1.51174 19.903 1.25571 20.0016 0.999706 20.0016C0.743706 20.0016 0.487667 19.9043 0.293 19.7083C-0.0976667 19.3177 -0.0976667 18.6843 0.293 18.2936L15.9196 2.66699H4.99971C4.44771 2.66699 3.99971 2.21899 3.99971 1.66699C3.99971 1.11499 4.44771 0.666992 4.99971 0.666992H18.333C18.4637 0.666992 18.5932 0.693799 18.7159 0.744466C18.9599 0.845799 19.1545 1.04047 19.2572 1.28581C19.3065 1.40714 19.333 1.53633 19.333 1.66699Z"
                                            fill="#28A745"
                                        />
                                    </svg>
                                </div>
                            </button>

                            <button className=' p-[20px_24px] rounded-[57px] text-[18px]  border border-[#FFF] text-white'>Book a Free Consultation</button>
                        </div>

                        <div className="mt-[32px] flex justify-center">
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-[24px] w-full max-w-[1200px]">
                                <div className="p-[16px_32px] rounded-[12px] border border-white/10 bg-[#F8F9FA]/10 backdrop-blur-[3.5px] text-center">
                                    <h1 className="text-[28px] sm:text-[30px] md:text-[32px] text-white font-bold">42K+</h1>
                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] text-white">Public Servants Helped</p>
                                </div>
                                <div className="p-[16px_32px] rounded-[12px] border border-white/10 bg-[#F8F9FA]/10 backdrop-blur-[3.5px] text-center">
                                    <h1 className="text-[28px] sm:text-[30px] md:text-[32px] text-white font-bold">$1.7B</h1>
                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] text-white">Benefits Recovered</p>
                                </div>
                                <div className="p-[16px_32px] rounded-[12px] border border-white/10 bg-[#F8F9FA]/10 backdrop-blur-[3.5px] text-center">
                                    <h1 className="text-[28px] sm:text-[30px] md:text-[32px] text-white font-bold">98%</h1>
                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] text-white">Client Satisfaction</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Banner;