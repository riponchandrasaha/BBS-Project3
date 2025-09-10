import React from 'react';
import Nav from '../../Components/Nav';
import Footer from '../../Components/Footer';
import Background from './Background';
import Footerbuttom from '../../Components/Footerbuttom';
import WhyUsPublicsurve from './WhyUsPublicsurve';
import Frequency from './Frequency';
import MessegeForm from './MessegeForm';

const Contact = () => {
    return (
        <div>
            <Nav></Nav>
            <Background></Background>
            <div className='max-w-[1440px] font-satoshi mx-auto px-4 mt-[100px] '>

                <div className=' '>
                    <h1 className=' lg:text-[60px] md:text-[45px] sm:text-[28px] text-[28px] text-center font-medium'>Get in Touch with Us</h1>
                    <p className=' text-[20px]  text-center  text-[#4A4C56] font-[500px]'>Whether you have questions or need support, we’re here to help. <br /> Contact us today we’d love to hear from you!</p>
                </div>
                <div className=' flex justify-center'>


                    <section className=' lg:grid lg:grid-cols-2 md:grid md:grid-cols-1 sm:grid sm:grid-cols-1 grid grid-cols-1 gap-[64px] mt-[56px] w-[1200px] '>
                        <div className=' w-full'>

                            <div>
                                <div>
                                    <h1 className=' lg:text-[42px]  font-medium'>Contact Us <br /> We’re Here to Help!</h1>
                                    <p className=' py-[24px_42px]'>Have questions or need assistance? Get in touch with us, and our team will be happy to assist you.</p>
                                </div>
                                <div className=' gap-4'>
                                    <div className=' flex items-center gap-[16px] '>
                                        <div className='bg-[#0A2342] rounded-[179px] w-[56px] h-[56px] p-[12px]'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                                                <path d="M2.66406 8L11.8814 13.2226C15.2795 15.148 16.7153 15.148 20.1134 13.2226L29.3307 8" stroke="white" stroke-width="1.25" stroke-linejoin="round" />
                                                <path d="M2.68509 17.9697C2.77225 22.0572 2.81584 24.1008 4.32401 25.6148C5.83217 27.1287 7.93117 27.1813 12.1292 27.2868C14.7165 27.3519 17.2783 27.3519 19.8657 27.2868C24.0637 27.1813 26.1626 27.1287 27.6709 25.6148C29.179 24.1008 29.2226 22.0572 29.3097 17.9697C29.3378 16.6555 29.3378 15.3491 29.3097 14.0348C29.2226 9.94743 29.179 7.90373 27.6709 6.38983C26.1626 4.87592 24.0637 4.82319 19.8657 4.71771C17.2783 4.65269 14.7165 4.65269 12.1292 4.71769C7.93117 4.82316 5.83217 4.87589 4.324 6.38981C2.81582 7.90372 2.77225 9.94741 2.68508 14.0348C2.65705 15.3491 2.65706 16.6555 2.68509 17.9697Z" stroke="white" stroke-width="1.25" stroke-linejoin="round" />
                                            </svg>
                                        </div>

                                        <div>
                                            <p className=' text-[20px] font-medium text-[#1E1E1E]'>Email</p>
                                            <p className=' text-[#4A4C56] text-[14px]'>info@publicservwealth.com</p>
                                        </div>
                                    </div>
                                    <div className=' flex items-center gap-[16px] mt-[24px]'>
                                        <div className='bg-[#0A2342] rounded-[179px] w-[56px] h-[56px] p-[12px]'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                                                <path d="M27.6732 6.47429C26.6905 4.88096 25.0758 3.75698 23.2198 3.38498C22.1064 3.15964 20.9745 3.66762 20.3985 4.64096L18.3145 8.16098C17.3932 9.71831 17.8505 11.7223 19.3571 12.725L21.1065 13.8876C19.6411 17.0556 17.057 19.6463 13.9037 21.109L12.7279 19.353C11.7212 17.8503 9.7159 17.397 8.15856 18.325L4.63447 20.4263C3.66381 21.005 3.16249 22.1356 3.38382 23.241C3.75049 25.0743 4.8745 26.6903 6.4665 27.6716C7.5345 28.3303 8.72237 28.6677 9.93037 28.6677C10.513 28.6677 11.0984 28.589 11.6784 28.4303C19.7838 26.205 26.2037 19.7903 28.4291 11.689C28.9171 9.91164 28.6492 8.05829 27.6732 6.47429ZM27.1423 11.3357C25.041 18.9863 18.9783 25.0437 11.3236 27.145C9.9116 27.533 8.43171 27.3183 7.16637 26.537C5.88771 25.7477 4.9851 24.4517 4.69176 22.9783C4.5811 22.425 4.83176 21.8597 5.31709 21.5703L8.84118 19.469C9.17318 19.2716 9.53844 19.177 9.89977 19.177C10.5691 19.177 11.2225 19.501 11.6211 20.0943L13.1078 22.3143C13.2851 22.5796 13.6223 22.6823 13.9183 22.5583C17.785 20.941 20.9357 17.785 22.557 13.8983C22.681 13.6037 22.5785 13.2636 22.3119 13.0863L20.097 11.613C19.1797 11.0036 18.9023 9.78497 19.4623 8.8383L21.545 5.31833C21.8356 4.83166 22.4065 4.57963 22.9785 4.69296C24.4506 4.98763 25.7478 5.8903 26.5371 7.1703C27.3185 8.43963 27.533 9.91833 27.1423 11.3357Z" fill="white" />
                                            </svg>
                                        </div>

                                        <div>
                                            <p className=' text-[20px] font-medium text-[#1E1E1E]'>Phone number</p>
                                            <p className=' text-[#4A4C56] text-[14px]'>844-4WEALTH</p>
                                        </div>
                                    </div>
                                    <div className=' flex  gap-[16px] mt-[24px]'>
                                        <div className='bg-[#0A2342] rounded-[179px] w-[56px] h-[56px] p-[12px]'>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                                                <path d="M16.0013 3.33301C9.75197 3.33301 4.66797 8.41701 4.66797 14.6663C4.66797 21.3103 10.84 25.3876 14.924 28.085L15.6306 28.5544C15.7426 28.629 15.872 28.6663 16 28.6663C16.128 28.6663 16.2573 28.629 16.3693 28.5544L17.076 28.085C21.16 25.3876 27.332 21.3103 27.332 14.6663C27.3346 8.41701 22.2506 3.33301 16.0013 3.33301ZM16.3426 26.973L16.0013 27.1995L15.66 26.973C11.8133 24.4316 6.0013 20.593 6.0013 14.6663C6.0013 9.15167 10.4866 4.66634 16.0013 4.66634C21.516 4.66634 26.0013 9.15167 26.0013 14.6663C26.0013 20.593 20.1893 24.433 16.3426 26.973ZM16.0013 10.6663C13.796 10.6663 12.0013 12.461 12.0013 14.6663C12.0013 16.8717 13.796 18.6663 16.0013 18.6663C18.2066 18.6663 20.0013 16.8717 20.0013 14.6663C20.0013 12.461 18.2066 10.6663 16.0013 10.6663ZM16.0013 17.333C14.5306 17.333 13.3346 16.137 13.3346 14.6663C13.3346 13.1957 14.5306 11.9997 16.0013 11.9997C17.472 11.9997 18.668 13.1957 18.668 14.6663C18.668 16.137 17.472 17.333 16.0013 17.333Z" fill="white" />
                                            </svg>
                                        </div>

                                        <div>
                                            <p className=' text-[20px] font-medium text-[#1E1E1E]'>Address</p>
                                            <p className=' text-[#4A4C56] text-[14px]'>8605 Santa Monica Blvd <br />
                                                #178050 West Hollywood <br />
                                                Ca 90069 United States</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <MessegeForm></MessegeForm>

                    </section>
                </div>

            </div>
            <WhyUsPublicsurve/>
            <Frequency/>
            <Footer></Footer>
            <Footerbuttom></Footerbuttom>
        </div>

    );
};

export default Contact;