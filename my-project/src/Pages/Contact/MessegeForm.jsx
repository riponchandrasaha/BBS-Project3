import React from 'react';

const MessegeForm = () => {
    return (
        <div>
            <form className=" p-[32px]  rounded-2xl lg:w-[643px]  text-black  border border-[#E9E9EA] bg-[#F8F9FA] shadow-[2px_9px_12px_0_rgba(0,0,0,0.07)]">
                <div className=' flex gap-[16px] items-center'>

                    <h2 className="text-[#1E1E1E] font-medium text-[32px] text-black">Send Us a Message</h2>

                </div>



                <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
                    {/* Name */}
                    <div className="flex flex-col">
                        <label className="text-gray-700 text-sm py-[24px_8px] ">Name</label>
                        <input
                            type="text"
                            placeholder="Write your name..."
                            className="p-3 rounded-[8px]  border border-[#E9E9EA] bg-[#FFF] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Phone Number */}
                    <div className="flex flex-col">
                        <label className="text-gray-700 text-sm py-[24px_8px] ">Email</label>
                        <input
                            type="email"
                            placeholder="yourmailname@email.com"
                            className="p-3 rounded-[8px]  border border-[#E9E9EA] bg-[#FFF] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex flex-col ">
                        <label className="text-gray-700 py-[0px_8px] text-sm ">Phone number</label>
                        <input
                            type="tel"
                            placeholder="+880-121-313"
                            className="p-3 rounded-[8px]  border border-[#E9E9EA] bg-[#FFF] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* proffection */}
                    <div className="flex flex-col">
                        <label className="text-gray-700 text-sm py-[0px_8px] ">Profession</label>
                        <select
                            className="p-3 rounded-[8px]  border border-[#E9E9EA] bg-[#FFF] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="" disabled selected>
                                Write your profession
                            </option>
                            <option value="public">Public Sector</option>
                            <option value="private">Private Sector</option>
                            <option value="nonprofit">Non-Profit</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="flex flex-col">
                    <label className="text-gray-700 text-sm py-[24px_8px] ">Select your sector</label>
                    <input
                        type="text"
                        placeholder="Write your name..."
                        className=" h-[126px] p-3 rounded-[8px]  border border-[#E9E9EA] bg-[#FFF] focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <p className=' mt-[32px] text-[#5D5D5D]'>We typically respond within 24 hours during business days</p>


                <button
                    type="submit"
                    className="mt-[32px] rounded-[681px] bg-[#28A745] text-white p-[19px_20px] w-[237px]  hover:bg-blue-700 duration-300"
                >
                    Send Message
                </button>
            </form>
        </div>
    );
};

export default MessegeForm;