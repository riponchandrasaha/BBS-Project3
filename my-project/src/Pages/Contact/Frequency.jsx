import React from 'react';

const Frequency = () => {
    return (
        <div className=' max-w-[1440px] font-satoshi mx-auto lg:mt-[180px] lg:mb-[135px] lg:p-0 md:p-8 sm:p-4 p-4 '>

            <h1 className=' lg:text-[48px] mb-[8px] font-medium'>Frequently Asked Questions</h1>
            <p className=' mb-[40px]'>Have questions? Find answers to common inquiries <br />
                about our services, pricing, and features.</p>
            <div className=' lg:flex gap-[64px] '>
                <div className=' w-full'>


                    <div className="collapse collapse-plus border-b border-[color:var(--Gray-Black-100,#D2D2D5)] rounded-none ">
                        <input type="radio" name="my-accordion-3" defaultChecked />
                        <div className="collapse-title font-semibold">Do you provide Unbiased Retirement Strategies?</div>
                        <div className="collapse-content text-sm ">Click the "Sign Up" button in the top right corner and follow the registration process.</div>

                    </div>
                    <div className="collapse collapse-plus border-b border-[color:var(--Gray-Black-100,#D2D2D5)] rounded-none  ">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-semibold">Who do you serve?</div>
                        <div className="collapse-content text-sm">Click on "Forgot Password" on the login page and follow the instructions sent to your email.</div>
                    </div>
                    <div className="collapse collapse-plus border-b border-[color:var(--Gray-Black-100,#D2D2D5)] rounded-none ">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-semibold">What frameworks do you offer?</div>
                        <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
                    </div>
                    <div className="collapse collapse-plus border-b border-[color:var(--Gray-Black-100,#D2D2D5)] rounded-none ">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-semibold">What happens in a consultation?</div>
                        <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
                    </div>
                </div>
                <div className='border border-[color:var(--Gray-Black-50,#E9E9EA)] lg:mt-0 md:mt-8 mt-4 rounded-[12px]  bg-[#F8F9FA]'>
                    <div className=' lg:w-[368px] p-[80px_32px]'>
                        <h1 className='text-[24px] text-center font-bold'>Don’t see the answer you need?</h1>
                        <p className='text-[18px] mt-[16px] text-center text-[#4A4C56]'>Drop us a message, and our team will respond promptly to assist you. We're here to help!</p>
                        <div className=' flex justify-center'>
                            <button className='bg-[#28A745] p-[16px_24px] gap-[8px] w-[181px] h-[56px] text-[16px] rounded-[63px] btn btn-ghost mt-[40px]  text-[#fff] '>Contact us</button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Frequency;