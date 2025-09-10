import React from 'react';
import Card from './Card';

const Specialization = () => {
    return (
        <div className="max-w-[1440px] mx-auto xl:p-0 md:p-8 sm:p-4 p-4">
            <div className="bg-white font-satoshi gap-[24px] flex flex-col xl:flex-row xl:mt-[200px] md:mt-[100px] sm:mt-[80px] mt-[60px]">

                {/* Left Content */}
                <div className="w-full xl:w-[1019px] md:w-[700px] sm:w-full">
                    <p className="text-[18px]">Specialization</p>
                    <p className="xl:text-[48px] md:text-[33px] sm:text-[25px] text-[25px] font-semibold">
                        We Speak Your <br />
                        Financial Language
                    </p>
                </div>

                {/* Right Content */}
                <div className="w-full xl:w-[421px] mt-6 xl:mt-0">
                    <p className="mb-[24px] text-[18px] max-w-full md:max-w-[500px] sm:max-w-[250px]">
                        For federal employees, educators, first responders, and state/local
                        government nurses or healthcare professionals navigating
                    </p>
                    <button className="btn btn-ghost bg-[#28A745]  text-white p-[4px_4px_4px_24px] rounded-[57px] gap-[10px]  h-[56px]  xl:text-[18px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                        Explore Your Options
                        <div className=' bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[48px] h-[48px] flex justify-center items-center rounded-[93px] p-[7px_7.07px_7px_6.93px'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M19.333 1.66699V15.0003C19.333 15.5523 18.885 16.0003 18.333 16.0003C17.781 16.0003 17.333 15.5523 17.333 15.0003V4.08171L1.70641 19.7083C1.51174 19.903 1.25571 20.0016 0.999706 20.0016C0.743706 20.0016 0.487667 19.9043 0.293 19.7083C-0.0976667 19.3177 -0.0976667 18.6843 0.293 18.2936L15.9196 2.66699H4.99971C4.44771 2.66699 3.99971 2.21899 3.99971 1.66699C3.99971 1.11499 4.44771 0.666992 4.99971 0.666992H18.333C18.4637 0.666992 18.5932 0.693799 18.7159 0.744466C18.9599 0.845799 19.1545 1.04047 19.2572 1.28581C19.3065 1.40714 19.333 1.53633 19.333 1.66699Z" fill="#28A745" />
                            </svg>
                        </div>

                    </button>
                </div>
            </div>

            {/* Card Section */}
            <div className="mt-[40px]">
                <Card />
            </div>
        </div>
    );
};

export default Specialization;
