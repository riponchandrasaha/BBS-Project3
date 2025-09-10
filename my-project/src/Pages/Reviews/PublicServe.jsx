import React from 'react';
import Nav from '../../Components/Nav';
import Footer from '../../Components/Footer';
import Banner from './Banner';

const PublicServe = () => {
    return (
        <div>
            <Nav></Nav>
            <Banner></Banner>
            <div className='max-w-[1440px] font-satoshi mx-auto px-4 '>


                <div className='text-center lg:mt-[100px]'>

                    <p className=' lg:text-[48px] md:text-[22px] sm:text-[18px] text-[18px] font-semibold  lg:py-0 md:py-8 py-4 '>The GapGuardian Difference</p>

                </div>
                <div className=' lg:grid lg:grid-cols-3 md:grid md:grid-cols-2 sm:grid sm:grid-cols-1 grid grid-cols-1 lg:gap-[32px] md:gap-[20px] sm:gap-[15px] gap-[15px] lg:mt-[100px] lg:py-0 md:py-8 py-4'>
                    <div className='p-[16px] rounded-[8px] border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]'>

                        <h1 className=' text-[24px] py-[16px] font-semibold'>Discovery</h1>
                        <p>Our proprietary technology audits 127 financial variables most overlook.</p>
                    </div>
                    <div className='p-[16px] rounded-[8px] border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]'>

                        <h1 className=' text-[24px] py-[16px] font-semibold'>Precision</h1>
                        <p>Identifies exact shortfalls, down to the dollar, in pensions, taxes & legacy plans.</p>
                    </div>
                    <div className='p-[16px] rounded-[8px] border border-[#E9E9EA] bg-white shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)]'>

                        <h1 className=' text-[24px] py-[16px] font-semibold'>Resolution</h1>
                        <p>Your dedicated advisor builds a gap-proof strategy tailored to your life.</p>
                    </div>

                </div>

                <div className='gap-[24px] mt-[100px] '>


                    <div className='items-center justify-center text-center lg:mt-[48px] md:mt-8 mt-4'>
                        <p className=' text-[18px]'>Testimonial</p>
                        <p className=' lg:text-[48px] font-bold '>Trusted by Those Who Serve</p>
                    </div>
                    {/* card */}
                    <div className=' mt-[48px] lg:grid lg:grid-cols-2 md:grid md:grid-cols-1 sm:grid sm:grid-cols-1 grid grid-cols-1 gap-[32px]'>
                        {/* 1 */}
                        <div className='rounded-[12px] border-l-[3px] p-[24px] border-l-[#3A7BFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] '>
                            <p className='text-[18px] text-[#1E1E1E] font-semibold leading-[140%] tracking-[-0.18px] mb-[8px] mt-[10px]'>How We Helped:</p>
                            <p className=' mt-[10px] text-[18px]'>Our team used GapGuardian’s proprietary gap analysis to restructure her
                                assets, aligning them with her CalSTRS benefits.</p>
                            <div className=' mt-[10px] text-[18px]'>
                                <p >GapGuardian Exposed:</p>
                                <p>43% income gap post-retirement</p>
                                <p>No survivor protection for spouse</p>
                                <p className=' mb-[24px]'> <span className=' font-semibold'>Result:</span> Now receives 94% of her final salary for life, with built-in
                                    survivor security.</p>
                                <hr />
                            </div>


                            <div className=' items-center flex gap-[16px] mb-[16px] mt-[27px]'>

                                <img src="../../public/Ellipse 1.svg" alt="" />
                                <div className=' gap-[8px]'>
                                    <p className=' text-[18px] font-bold'>Dr. Elena Rodriguez</p>
                                    <p>ICU Director, Major Hospital System</p>
                                </div>
                            </div>
                            {/* button */}


                            <button className='btn btn-ghost p-[8px] text-[#3A7BFF] bg-[#DBEAFE] rounded-[4px] text-[14px]'>The Educator’s $380K Pension Shortfall (Solved)</button>






                        </div>
                        <div className='rounded-[12px] border-l-[3px] p-[24px] border-l-[#3A7BFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] '>
                            <p className='text-[18px] text-[#1E1E1E] font-semibold leading-[140%] tracking-[-0.18px] mb-[8px] mt-[10px]'>How We Helped:</p>
                            <p className=' mt-[10px] text-[18px]'>Our team used GapGuardian’s proprietary gap analysis to restructure her
                                assets, aligning them with her CalSTRS benefits.</p>
                            <div className=' mt-[10px] text-[18px]'>
                                <p >GapGuardian Exposed:</p>
                                <p>43% income gap post-retirement</p>
                                <p>No survivor protection for spouse</p>
                                <p className=' mb-[24px]'> <span className=' font-semibold'>Result:</span> Now receives 94% of her final salary for life, with built-in
                                    survivor security.</p>
                                <hr />
                            </div>


                            <div className=' items-center flex gap-[16px] mb-[16px] mt-[27px]'>

                                <img src="../../public/Ellipse 1.svg" alt="" />
                                <div className=' gap-[8px]'>
                                    <p className=' text-[18px] font-bold'>Dr. Elena Rodriguez</p>
                                    <p>ICU Director, Major Hospital System</p>
                                </div>
                            </div>
                            {/* button */}


                            <button className='btn btn-ghost p-[8px] text-[#3A7BFF] bg-[#DBEAFE] rounded-[4px] text-[14px]'>The Educator’s $380K Pension Shortfall (Solved)</button>






                        </div>
                        <div className='rounded-[12px] border-l-[3px] p-[24px] border-l-[#3A7BFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] '>
                            <p className='text-[18px] text-[#1E1E1E] font-semibold leading-[140%] tracking-[-0.18px] mb-[8px] mt-[10px]'>How We Helped:</p>
                            <p className=' mt-[10px] text-[18px]'>Our team used GapGuardian’s proprietary gap analysis to restructure her
                                assets, aligning them with her CalSTRS benefits.</p>
                            <div className=' mt-[10px] text-[18px]'>
                                <p >GapGuardian Exposed:</p>
                                <p>43% income gap post-retirement</p>
                                <p>No survivor protection for spouse</p>
                                <p className=' mb-[24px]'> <span className=' font-semibold'>Result:</span> Now receives 94% of her final salary for life, with built-in
                                    survivor security.</p>
                                <hr />
                            </div>


                            <div className=' items-center flex gap-[16px] mb-[16px] mt-[27px]'>

                                <img src="../../public/Ellipse 1.svg" alt="" />
                                <div className=' gap-[8px]'>
                                    <p className=' text-[18px] font-bold'>Dr. Elena Rodriguez</p>
                                    <p>ICU Director, Major Hospital System</p>
                                </div>
                            </div>
                            {/* button */}


                            <button className='btn btn-ghost p-[8px] text-[#3A7BFF] bg-[#DBEAFE] rounded-[4px] text-[14px]'>The Educator’s $380K Pension Shortfall (Solved)</button>






                        </div>
                        <div className='rounded-[12px] border-l-[3px] p-[24px] border-l-[#3A7BFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] '>
                            <p className='text-[18px] text-[#1E1E1E] font-semibold leading-[140%] tracking-[-0.18px] mb-[8px] mt-[10px]'>How We Helped:</p>
                            <p className=' mt-[10px] text-[18px]'>Our team used GapGuardian’s proprietary gap analysis to restructure her
                                assets, aligning them with her CalSTRS benefits.</p>
                            <div className=' mt-[10px] text-[18px]'>
                                <p >GapGuardian Exposed:</p>
                                <p>43% income gap post-retirement</p>
                                <p>No survivor protection for spouse</p>
                                <p className=' mb-[24px]'> <span className=' font-semibold'>Result:</span> Now receives 94% of her final salary for life, with built-in
                                    survivor security.</p>
                                <hr />
                            </div>


                            <div className=' items-center flex gap-[16px] mb-[16px] mt-[27px]'>

                                <img src="../../public/Ellipse 1.svg" alt="" />
                                <div className=' gap-[8px]'>
                                    <p className=' text-[18px] font-bold'>Dr. Elena Rodriguez</p>
                                    <p>ICU Director, Major Hospital System</p>
                                </div>
                            </div>
                            {/* button */}


                            <button className='btn btn-ghost p-[8px] text-[#3A7BFF] bg-[#DBEAFE] rounded-[4px] text-[14px]'>The Educator’s $380K Pension Shortfall (Solved)</button>






                        </div>
                        <div className='rounded-[12px] border-l-[3px] p-[24px] border-l-[#3A7BFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] '>
                            <p className='text-[18px] text-[#1E1E1E] font-semibold leading-[140%] tracking-[-0.18px] mb-[8px] mt-[10px]'>How We Helped:</p>
                            <p className=' mt-[10px] text-[18px]'>Our team used GapGuardian’s proprietary gap analysis to restructure her
                                assets, aligning them with her CalSTRS benefits.</p>
                            <div className=' mt-[10px] text-[18px]'>
                                <p >GapGuardian Exposed:</p>
                                <p>43% income gap post-retirement</p>
                                <p>No survivor protection for spouse</p>
                                <p className=' mb-[24px]'> <span className=' font-semibold'>Result:</span> Now receives 94% of her final salary for life, with built-in
                                    survivor security.</p>
                                <hr />
                            </div>


                            <div className=' items-center flex gap-[16px] mb-[16px] mt-[27px]'>

                                <img src="../../public/Ellipse 1.svg" alt="" />
                                <div className=' gap-[8px]'>
                                    <p className=' text-[18px] font-bold'>Dr. Elena Rodriguez</p>
                                    <p>ICU Director, Major Hospital System</p>
                                </div>
                            </div>
                            {/* button */}


                            <button className='btn btn-ghost p-[8px] text-[#3A7BFF] bg-[#DBEAFE] rounded-[4px] text-[14px]'>The Educator’s $380K Pension Shortfall (Solved)</button>






                        </div>
                        <div className='rounded-[12px] border-l-[3px] p-[24px] border-l-[#3A7BFF] shadow-[0_4px_4px_0_rgba(0,0,0,0.25)] '>
                            <p className='text-[18px] text-[#1E1E1E] font-semibold leading-[140%] tracking-[-0.18px] mb-[8px] mt-[10px]'>How We Helped:</p>
                            <p className=' mt-[10px] text-[18px]'>Our team used GapGuardian’s proprietary gap analysis to restructure her
                                assets, aligning them with her CalSTRS benefits.</p>
                            <div className=' mt-[10px] text-[18px]'>
                                <p >GapGuardian Exposed:</p>
                                <p>43% income gap post-retirement</p>
                                <p>No survivor protection for spouse</p>
                                <p className=' mb-[24px]'> <span className=' font-semibold'>Result:</span> Now receives 94% of her final salary for life, with built-in
                                    survivor security.</p>
                                <hr />
                            </div>


                            <div className=' items-center flex gap-[16px] mb-[16px] mt-[27px]'>

                                <img src="../../public/Ellipse 1.svg" alt="" />
                                <div className=' gap-[8px]'>
                                    <p className=' text-[18px] font-bold'>Dr. Elena Rodriguez</p>
                                    <p>ICU Director, Major Hospital System</p>
                                </div>
                            </div>
                            {/* button */}


                            <button className='btn btn-ghost p-[8px] text-[#3A7BFF] bg-[#DBEAFE] rounded-[4px] text-[14px]'>The Educator’s $380K Pension Shortfall (Solved)</button>






                        </div>


                    </div>

                    <div className="bg-[#0A2342] flex italic gap-[8px] p-[10px_20px] rounded-[11px] items-center 
                        w-full max-w-[1004px] h-auto min-h-[64px] mt-[40px] mb-[100px] mx-auto">

                        <svg xmlns="http://www.w3.org/2000/svg"
                            className="lg:w-[28px] lg:h-[28px] md:w-full md:h-full w-full h-full"
                            viewBox="0 0 32 32" fill="none">
                            <path fillRule="evenodd" clipRule="evenodd"
                                d="M14.6659 17.3333C14.6659 17.6869 14.8064 18.026 15.0564 18.2761C15.3065 18.5261 15.6456 18.6666 15.9993 18.6666C16.3529 18.6666 16.692 18.5261 16.9421 18.2761C17.1921 18.026 17.3326 17.6869 17.3326 17.3333V13.3333C17.3326 12.9796 17.1921 12.6405 16.9421 12.3904C16.692 12.1404 16.3529 11.9999 15.9993 11.9999C15.6456 11.9999 15.3065 12.1404 15.0564 12.3904C14.8064 12.6405 14.6659 12.9796 14.6659 13.3333V17.3333ZM17.3326 21.3186C17.3326 20.965 17.1921 20.6258 16.9421 20.3758C16.692 20.1257 16.3529 19.9853 15.9993 19.9853C15.6456 19.9853 15.3065 20.1257 15.0564 20.3758C14.8064 20.6258 14.6659 20.965 14.6659 21.3186V21.3333C14.6659 21.6869 14.8064 22.026 15.0564 22.2761C15.3065 22.5261 15.6456 22.6666 15.9993 22.6666C16.3529 22.6666 16.692 22.5261 16.9421 22.2761C17.1921 22.026 17.3326 21.6869 17.3326 21.3333V21.3186ZM12.5019 6.21325C14.0259 3.47058 17.9713 3.47058 19.4953 6.21325L28.2966 22.0559C29.7779 24.7226 27.8499 27.9986 24.8006 27.9986H7.19792C4.14725 27.9986 2.21925 24.7226 3.70059 22.0559L12.5019 6.21325Z"
                                fill="white" />
                        </svg>

                        <h1 className="lg:text-[16px] text-[#fff]  leading-snug">
                            All testimonials are from real clients. However, to protect our clients’ privacy,
                            the photos shown are not of the actual individuals.
                        </h1>
                    </div>

                </div>

                <Footer></Footer>

            </div>
        </div>

    );
};

export default PublicServe;