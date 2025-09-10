import React from 'react';

const Frequently = () => {
    return (
        <div className='max-w-[1440px] font-satoshi mx-auto lg:p-0 md:p-8 p-4'>
            <div className=' lg:mt-[200px] md:mt-[50px] sm:mt-[50px] mt-[50px]'>
                <p>FAQ</p>
                <h1 className=' lg:text-[48px] md:text-[32px] sm:text-[28px] text-[28px] mb-[8px]'>Frequently Asked Questions</h1>
                <p className=' mb-[40px]'>Have questions? Find answers to common inquiries <br />
                    about our services, pricing, and features.</p>
                <div className=' lg:flex gap-[64px] '>
                    <div className=' w-full'>


                        <div className="collapse collapse-plus bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-3" defaultChecked />
                            <div className="collapse-title font-semibold">Do you provide Unbiased Retirement Strategies?</div>
                            <div className="collapse-content text-sm ">Click the "Sign Up" button in the top right corner and follow the registration process.</div>

                        </div>
                        <div className="collapse collapse-plus bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-3" />
                            <div className="collapse-title font-semibold">Who do you serve?</div>
                            <div className="collapse-content text-sm">Click on "Forgot Password" on the login page and follow the instructions sent to your email.</div>
                        </div>
                        <div className="collapse collapse-plus bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-3" />
                            <div className="collapse-title font-semibold">What frameworks do you offer?</div>
                            <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
                        </div>
                        <div className="collapse collapse-plus bg-base-100 border border-base-300">
                            <input type="radio" name="my-accordion-3" />
                            <div className="collapse-title font-semibold">What happens in a consultation?</div>
                            <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
                        </div>
                    </div>
                    <div className=' bg-[#F8F9FA] rounded-[12px]'>
                        <div className=' w-[368px] p-[80px_32px]'>
                            <h1 className='text-[24px] text-center font-bold'>Don’t see the answer you need?</h1>
                            <p className='text-[18px] mt-[16px] text-center text-[#4A4C56]'>Drop us a message, and our team will respond promptly to assist you. We're here to help!</p>
                            <div className='flex justify-center'>
                                <button className='bg-[#28A745] p-[16px_24px] w-[181px] h-[56px] text-[16px]  rounded-[63px] btn btn-ghost mt-[40px]  text-[#fff] '>Contact us</button>
                            </div>

                        </div>

                    </div>

                </div>
            </div>

            <div className=' bg-[#0A2342]  lg:p-[70px_64px] md:p-[55px_59px] sm:p-[20px_20px] p-[20px_20px]  lg:flex lg:justify-between items-center rounded-[24px] mt-[119px] mb-[56px]'>

                <div>
                    <h1 className='text-[#D4AF37] lg:text-[32px] md:text-[25px] sm:text-[20px] text-[20px]'>Ready to Secure Your Financial Future?</h1>
                    <p className=' text-white lg:text-[18px] md:text-[15px] sm:text-[12px] text-[12px]'>Whether you're a public servant or private sector employee, we're here to <br /> help you build the secure future you deserve.</p>
                </div>
                <button className=' bg-[#28A745] lg:p-[16px_30px] md:p-[8px_16px] sm:p-[8px_16px] p-[8px_16px] lg:mt-0 md:mt-4 sm:mt gap-[8px] rounded-[12px] lg:text-[18px] text-white'>Schedule Your Free Consultation</button>

            </div>

        </div>
    );
};

export default Frequently;