import React from 'react';

const About = () => {
    return (
        <div className='max-w-[1440px] font-satoshi mx-auto gap-[60px] mt-[100px] xl:grid xl:grid-cols-2 xl:p-0 md:p-8 sm:p-4 p-4  bg-white md:grid md:grid-cols-1 sm:grid sm:grid-cols-1 grid grids-cols-1'>
            <div><img src="/bg4.png" className='xl:w-full  rounded-[24px]' alt="" srcset="" /></div>
            <div className=' xl:w-[704px] py-[40px]'>
                <p>About us</p>
                <p className=' xl:text-[48px] md:text-[30px] sm:text-[25px] text-[25px] text-[#1E1E1E] font-semibold'>About PublicServ Wealth Group Guiding Those Who Serve</p>
                <p className='text-[#4A4C56] text-[18px]'>At PublicServ Wealth Group, we specialize in helping educators, first responders, and government
                    professionals navigate the unique financial challenges of public service. Our team of credentialed
                    advisors delivers tailored strategies to optimize pensions, reduce taxes, and protect legacies, so
                    you can focus on what matters most: serving your community.</p>

            </div>
        </div>
    );
};

export default About;