import React from 'react';

const MeetAdvisor = () => {
    return (
         <div className='gap-[60px]  rounded-[24px] lg:p-[70px_64px] md:p-[45px_50px] sm:p-[40px_40px] p-[40px_40px] border border-[#0077B6] bg-[#0A2342] lg:flex items-center lg:justify-between'>
                <div className=' gap-[13px]'>
                    <h1 className='text-[#D4AF37] lg:text-[32px] md:text-[20px] sm:text-[18px] text-[18px]'>Meet Your Advisor</h1>
                    <p className='text-[white] text-[18px]'>Discover how our tailored approach can secure your financial future. <br /> Take the first step toward retirement confidence.</p>
                </div>

                <div className='mt-2 '>
                    <button className='btn btn-ghost bg-[#28A745] text-[white] rounded-[12px] p-[16px_30px] text-[12px] '>Schedule Your Free Consultation</button>
                </div>
            </div>
    );
};

export default MeetAdvisor;