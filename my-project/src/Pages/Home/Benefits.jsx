import React from 'react';

const Benefits = () => {
    return (
        <div className='xl:p-0 md:p-8 sm:p-4 p-4 mb-25'>
            <div className='max-w-[1440px] font-satoshi mx-auto xl:gap-[60px] xl:mt-[100px]  rounded-[24px] border border-[#0077B6] bg-[#0A2342] xl:p-[70px_64px] md:p-[35px_35px] sm:p-[35px_35px] p-[35px_35px] xl:flex xl:items-center xl:justify-between'>
                <div>
                    <h1 className='text-[#D4AF37] xl:text-[32px] md:text-[25px] sm:text-[20px] text-[20px] font-semibold'>Ready to Maximize Your Public <br />
                        Service Benefits?</h1>
                    <p className='text-[white]'>Join thousands of public servants who've discovered the power of <br /> specialized retirement planning.</p>
                </div>

                <div>
                    <button className='btn btn-ghost bg-[#28A745] xl:mt-0 md:mt-8 sm:mt-4 mt-4 xl:h-[58px] xl:text-[18px] md:text-[15px] sm:text-[12px] text-[12px] text-[white] rounded-[12px] p-[16px_30px]'>Schedule Your Free Consultation</button>
                </div>

            </div>
        </div>


    );
};

export default Benefits;