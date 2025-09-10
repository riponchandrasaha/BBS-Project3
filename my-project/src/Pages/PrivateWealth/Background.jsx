import React from 'react';
import ArrowIcon from '../../Components/icons/ArrowIcon';

const Background = () => {
    return (
        <div className=' max-w-[1440px] font-satoshi mx-auto px-4 py-[200px]'>
            <div className="flex justify-center items-center w-full">
                <button className="bg-[#0A2342] text-white btn btn-ghost p[10px_23px] [leading-trim:both] [text-edge:cap] rounded-[33px] flex items-center justify-center gap-[4px] h-[29px] text-[12px] ">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="11"
                        viewBox="0 0 10 11"
                        fill="none"
                    >
                        <circle
                            cx="5"
                            cy="5.5"
                            r="3.5"
                            fill="#0A2342"
                            stroke="url(#paint0_radial_6418_610)"
                            strokeWidth="3"
                        />
                        <defs>
                            <radialGradient
                                id="paint0_radial_6418_610"
                                cx="0"
                                cy="0"
                                r="1"
                                gradientUnits="userSpaceOnUse"
                                gradientTransform="translate(5 5.5) rotate(90) scale(6)"
                            >
                                <stop offset="0.524038" stopColor="white" />
                                <stop offset="1" stopColor="#3A7BFF" />
                            </radialGradient>
                        </defs>
                    </svg>
                    PublicServ Private Wealth
                </button>
            </div>


            <h1 className=' lg:text-[56px] md:text-[46px] sm:text-[36px] text-[28px] font-bold text-center'>PublicServ Private Wealth</h1>
            <p className=' text-center mb-[42px]'>Confidential wealth solutions for public servants with $500K+ portfolios</p>

            <div className='flex justify-center items-center mb-[56px]'>
                <form className="bg-[#0A2342]  text-white p-6 rounded-2xl shadow-md w-[750px] ">
                    <div className=' flex gap-[16px] items-center'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M20.5 9H19V6.99998C19 3.14016 15.8599 0 12 0C8.14012 0 5.00002 3.14016 5.00002 6.99998V9H3.50002C3.43434 8.99996 3.3693 9.01286 3.30862 9.03797C3.24793 9.06309 3.19279 9.09992 3.14636 9.14635C3.09992 9.19279 3.06309 9.24793 3.03797 9.30862C3.01286 9.3693 2.99996 9.43434 3 9.50002V22C3 23.103 3.89695 24 5.00002 24H19C20.103 24 21 23.103 21 22V9.50002C21 9.43434 20.9871 9.3693 20.962 9.30862C20.9369 9.24793 20.9001 9.19279 20.8536 9.14635C20.8072 9.09992 20.7521 9.06309 20.6914 9.03797C20.6307 9.01286 20.5657 8.99996 20.5 9ZM13.4971 19.4448C13.5048 19.5147 13.4977 19.5855 13.4763 19.6524C13.4548 19.7194 13.4195 19.7811 13.3726 19.8335C13.3257 19.8859 13.2683 19.9278 13.2041 19.9565C13.1399 19.9852 13.0704 20 13 20H11C10.9297 20 10.8602 19.9852 10.796 19.9565C10.7318 19.9278 10.6743 19.8859 10.6274 19.8335C10.5805 19.7811 10.5452 19.7194 10.5238 19.6524C10.5023 19.5855 10.4952 19.5147 10.503 19.4448L10.8184 16.6084C10.3062 16.2359 10 15.6465 10 15C10 13.897 10.897 13 12 13C13.1031 13 14.0001 13.8969 14.0001 15C14.0001 15.6465 13.6939 16.2359 13.1817 16.6084L13.4971 19.4448ZM16 9H8.00002V6.99998C8.00002 4.79442 9.79444 3 12 3C14.2056 3 16 4.79442 16 6.99998V9Z" fill="white" />
                        </svg>
                        <h2 className="text-xl font-semibold text-[32px] text-white">Verify Eligibility</h2>

                    </div>
                    <h2 className=' py-[16px_24px]'>Complete verification to access exclusive wealth solutions</h2>
                    <div className="flex flex-col mb-[16px]">

                        <input
                            type="text"
                            placeholder="Your name "
                            className="p-3 rounded-[8px] border border-[#334D71] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Name */}
                        <div className="flex flex-col">

                            <input
                                type="text"
                                placeholder="Your name "
                                className="p-3 rounded-[8px] border border-[#334D71] focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Phone Number */}
                        <div className="flex flex-col">

                            <input
                                type="tel"
                                placeholder="State"
                                className="p-3 rounded-[8px] border border-[#334D71] focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col py-[16px]">

                        <input
                            type="text"
                            placeholder="Your professional email"
                            className="p-3 rounded-[8px] border border-[#334D71] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex flex-col">

                        <select
                            className="p-3 rounded-[8px] border border-[#334D71] focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="" disabled selected>
                                Select your sector
                            </option>
                            <option value="public">Public Sector</option>
                            <option value="private">Private Sector</option>
                            <option value="nonprofit">Non-Profit</option>
                            <option value="other">Other</option>
                        </select>
                    </div>


                    <button
                        type="submit"
                        className="mt-[16px] w-full bg-[#28A745] text-white p-[12px] rounded-lg hover:bg-blue-700 duration-300"
                    >
                        Request Access
                    </button>
                </form>
            </div>


            <div className=' p-[24px] lg:flex lg:justify-between shadow-[5px_4px_22px_0_rgba(0,0,0,0.10)] py-[56px_48px] rounded-[24px]'>
                <div className=' '>
                    <p className=' lg:text-[40px] md:text-[35px] sm:text-[28px] text-[28px] font-bold'>PublicServ Private Wealth</p>
                    <p className=' italic text-[24px] text-[#28A745]'>Refined Regional Investment Opportunities</p>
                    <p className=' py-[24px]'>Access to capital solutions backed by non-traditional collateral</p>

                    <div className='p-[16px_24px] rounded-[8px] bg-[#fcf9f9]'>
                        <p>Minimum Allocation</p>
                        <p className=' text-[24px] font-semibold'>$500,000</p>
                    </div>
                </div>
                <div> <img src="../../../public/g1.jpg" className=' lg:w-[637px] lg:h-[406px] rounded-[12px]' alt="" srcset="" /></div>
            </div>
            <div className='mt-[48px] mb-[100px] p-[24px] lg:flex lg:justify-between shadow-[5px_4px_22px_0_rgba(0,0,0,0.10)] py-[56px_48px] rounded-[24px]'>
                <div>
                    <p className=' lg:text-[40px] md:text-[35px] sm:text-[28px] text-[28px] font-bold'>Confidential Capital Solutions</p>
                    <p className=' text-[#28A745] text-[24px] italic'>Refined Regional Investment Opportunities</p>
                    <p className=' py-[24px]'>Access exclusive opportunities through our carefully curated portfolio of alternative services.</p>

                    <div className='p-[16px_24px] bg-[#fcf9f9] rounded-[8px]'>
                        <p>Specialty</p>
                        <p className=' text-[24px] font-semibold'>IncomeLock with guarantees</p>
                    </div>
                </div>
                <div> <img src="../../../public/g1.jpg" className=' lg:w-[637px] lg:h-[406px] rounded-[12px]' alt="" srcset="" /></div>
            </div>


            <div className='bg-[#0A2342] lg:p-[70px_64px] md:p-[50px_50px] sm:p-[45px_45px] p-[45px_45px] rounded-[24px]'>

                <h1 className='text-[#D4AF37] lg:text-[48px] md:text-[38px] sm:text-[28px] text-[28px] text-center'>Success Story</h1>
                <p className=' text-white'>PublicServ Wealth Group gave Me the Retirement I’d Stopped Dreaming of after 32 years of saving diligently, I’d accumulated $2.1M, only to watch it languish in my hospital’s 403(b), barely earning 2%. As someone who’d spent decades fixing hearts, I suddenly realized nobody was protecting mine when it came to retirement. I needed growth, but between 60-hour workweeks and complex finances, I had zero time to manage it. PublicServ Wealth Group changed everything. Their GrowthGuard strategy delivered around 12% annualized returns through automated tactical allocation – no daily oversight needed. Even more crucially, their Income lock system now guarantees me $15,000/month for life, regardless of market swings.</p>

                <p className=' text-[#fff] lg:py-[32px]'>The results I get:
                    • I'm able to retire 9 months early (and my colleagues still can’t believe it)
                    • Discovered my retirement income actually keeps up with what I made while operating
                    • Saved $300,000+ in taxes through their proactive structuring

                    What truly sets PSWG apart? They didn’t just optimize my portfolio, they understood the life I wanted and engineered every dollar to make it happen. For the first time since medical school, I feel completely in control of my time and money. </p>
                <div className=' flex items-center gap-[16px] justify-end'>
                    <img src="../../../public/Ellipse 3.svg" alt="" />
                    <div className=' text-white'>
                        <p>Dr. Alicia R.</p>
                        <p>Chief of Cardiac Surgery</p>
                    </div>
                </div>

            </div>

            <div className=' lg:grid lg:grid-cols-2 md:grid md:grid-cols-1 grid grid-cols-1   gap-[24px] mt-[100px]'>

                <div className='flex gap-[18px] bg-[#F8F9FA] rounded-[12px]'>

                    <div><img src="../../../public/m1.png" className='lg:w-[214px] lg:h-[321px] rounded-[18px] p-[12px]' alt="" srcset="" /></div>

                    <div>
                        <p className=' text-[20px] font-bold'>Name: Erik Ranberg</p>
                        <p className='italic text-[16px] py-[8px_20px]'>Title: Certified Federal Retirement Consultant</p>
                        <div className='bg-[#F8F9FA] flex gap-[8px]'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.8092 9.252V10.5268H9.74954L9.75138 12.4532L11.0215 12.4385V16.6874H12.9295V12.4385H14.4129L14.6252 10.5277H12.9295V9.46523C12.9295 9.16246 12.9997 9.04062 13.3542 9.04062H14.6252L14.6031 7.21846C14.6031 7.21846 14.0843 7.12523 13.2738 7.12523C11.496 7.12523 10.8092 8.196 10.8092 9.252Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM14.3012 7.87477C13.1262 7.87477 12.1745 8.85692 12.1745 10.0671C12.1745 10.2388 12.1929 10.4058 12.2298 10.5665C10.4622 10.4751 8.89569 9.60277 7.84708 8.27631C7.65744 8.61263 7.55822 8.99236 7.55908 9.37846C7.55908 10.1382 7.93385 10.8092 8.50523 11.2025C8.16638 11.1915 7.83544 11.0973 7.54154 10.9283V10.956C7.54154 12.0175 8.27446 12.9037 9.24738 13.1058C8.93468 13.1931 8.60586 13.2058 8.28738 13.1428C8.55692 14.0132 9.34246 14.6474 10.2729 14.6658C9.83618 15.0209 9.33233 15.2842 8.7915 15.4401C8.25067 15.5961 7.68395 15.6413 7.12523 15.5732C8.09101 16.2153 9.22488 16.5579 10.3846 16.5582C14.2957 16.5582 16.4345 13.2175 16.4345 10.3209C16.4347 10.2264 16.4328 10.1319 16.4289 10.0375C16.8473 9.72502 17.2067 9.34057 17.4905 8.90215C17.1032 9.07951 16.691 9.19626 16.2683 9.24831C16.716 8.96987 17.048 8.53915 17.2034 8.03538C16.7877 8.28998 16.3306 8.46992 15.8529 8.56708C15.657 8.34972 15.4177 8.17582 15.1504 8.05658C14.8831 7.93735 14.5939 7.87541 14.3012 7.87477Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.2692 7.5C9.53479 7.5 8.83042 7.79176 8.31109 8.31109C7.79176 8.83042 7.5 9.53479 7.5 10.2692V13.7308C7.5 14.4652 7.79176 15.1696 8.31109 15.6889C8.83042 16.2082 9.53479 16.5 10.2692 16.5H13.7308C14.4652 16.5 15.1696 16.2082 15.6889 15.6889C16.2082 15.1696 16.5 14.4652 16.5 13.7308V10.2692C16.5 9.53479 16.2082 8.83042 15.6889 8.31109C15.1696 7.79176 14.4652 7.5 13.7308 7.5H10.2692ZM14.0566 9.39138C14.0535 9.31558 14.0658 9.23994 14.0927 9.16901C14.1196 9.09807 14.1606 9.0333 14.2131 8.97858C14.2656 8.92386 14.3287 8.88032 14.3985 8.85058C14.4683 8.82084 14.5434 8.80551 14.6192 8.80551C14.6951 8.80551 14.7702 8.82084 14.84 8.85058C14.9098 8.88032 14.9728 8.92386 15.0254 8.97858C15.0779 9.0333 15.1189 9.09807 15.1457 9.16901C15.1726 9.23994 15.1849 9.31558 15.1818 9.39138C15.176 9.53666 15.1141 9.67402 15.0092 9.77473C14.9044 9.87543 14.7646 9.93167 14.6192 9.93167C14.4738 9.93167 14.3341 9.87543 14.2292 9.77473C14.1244 9.67402 14.0625 9.53666 14.0566 9.39138ZM12.0055 14.2505C11.4087 14.2505 10.8363 14.0134 10.4142 13.5913C9.99218 13.1693 9.75508 12.5969 9.75508 12C9.75508 11.4031 9.99218 10.8307 10.4142 10.4087C10.8363 9.98664 11.4087 9.74954 12.0055 9.74954C12.6024 9.74954 13.1748 9.98664 13.5969 10.4087C14.0189 10.8307 14.256 11.4031 14.256 12C14.256 12.5969 14.0189 13.1693 13.5969 13.5913C13.1748 14.0134 12.6024 14.2505 12.0055 14.2505ZM12 13.5102C12.3978 13.5102 12.7794 13.3521 13.0607 13.0708C13.342 12.7895 13.5 12.408 13.5 12.0102C13.5 11.6123 13.342 11.2308 13.0607 10.9495C12.7794 10.6682 12.3978 10.5102 12 10.5102C11.6022 10.5102 11.2206 10.6682 10.9393 10.9495C10.658 11.2308 10.5 11.6123 10.5 12.0102C10.5 12.408 10.658 12.7895 10.9393 13.0708C11.2206 13.3521 11.6022 13.5102 12 13.5102Z" fill="#0A2342" />
                            </svg>
                        </div>
                        <p className='py-[20px]'>Erik Ranberg, Certified Federal Retirement Consultant <br /> (FRCSM) and Marine Veteran, has a unique ability to  <br /> through the "fancy speak" and help you understand the com</p>

                        <p>See More</p>
                        <div className='mt-[20px] '>
                            <button className="btn bg-[#28A745] text-white p-[4px_4px_4px_20px] rounded-[48.857px] gap-[10px] w-[198px] h-[48px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Free consultation
                                <div className=' bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[40px] h-[40px] flex justify-center items-center rounded-[79.714px] p-[7px_7.07px_7px_6.93px'><svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                                    <path d="M22.3253 5.41602V16.2493C22.3253 16.6978 21.9613 17.0618 21.5128 17.0618C21.0643 17.0618 20.7003 16.6978 20.7003 16.2493V7.37797L8.00365 20.0746C7.84548 20.2328 7.63745 20.3129 7.42945 20.3129C7.22145 20.3129 7.01342 20.2339 6.85525 20.0746C6.53783 19.7572 6.53783 19.2426 6.85525 18.9252L19.5519 6.22852H10.6794C10.2309 6.22852 9.86695 5.86452 9.86695 5.41602C9.86695 4.96752 10.2309 4.60352 10.6794 4.60352H21.5128C21.6189 4.60352 21.7242 4.6253 21.8238 4.66646C22.0221 4.7488 22.1802 4.90697 22.2637 5.1063C22.3037 5.20489 22.3253 5.30985 22.3253 5.41602Z" fill="#28A745" />
                                </svg></div>

                            </button>
                        </div>
                    </div>



                </div>
              
                <div className='flex gap-[18px] bg-[#F8F9FA] rounded-[12px]'>

                    <div><img src="../../../public/m1.png" className='lg:w-[214px] lg:h-[321px] rounded-[18px] p-[12px]' alt="" srcset="" /></div>

                    <div>
                        <p className=' text-[20px] font-bold'>Name: Erik Ranberg</p>
                        <p className='italic text-[16px] py-[8px_20px]'>Title: Certified Federal Retirement Consultant</p>
                        <div className='bg-[#F8F9FA] flex gap-[8px]'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.8092 9.252V10.5268H9.74954L9.75138 12.4532L11.0215 12.4385V16.6874H12.9295V12.4385H14.4129L14.6252 10.5277H12.9295V9.46523C12.9295 9.16246 12.9997 9.04062 13.3542 9.04062H14.6252L14.6031 7.21846C14.6031 7.21846 14.0843 7.12523 13.2738 7.12523C11.496 7.12523 10.8092 8.196 10.8092 9.252Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM14.3012 7.87477C13.1262 7.87477 12.1745 8.85692 12.1745 10.0671C12.1745 10.2388 12.1929 10.4058 12.2298 10.5665C10.4622 10.4751 8.89569 9.60277 7.84708 8.27631C7.65744 8.61263 7.55822 8.99236 7.55908 9.37846C7.55908 10.1382 7.93385 10.8092 8.50523 11.2025C8.16638 11.1915 7.83544 11.0973 7.54154 10.9283V10.956C7.54154 12.0175 8.27446 12.9037 9.24738 13.1058C8.93468 13.1931 8.60586 13.2058 8.28738 13.1428C8.55692 14.0132 9.34246 14.6474 10.2729 14.6658C9.83618 15.0209 9.33233 15.2842 8.7915 15.4401C8.25067 15.5961 7.68395 15.6413 7.12523 15.5732C8.09101 16.2153 9.22488 16.5579 10.3846 16.5582C14.2957 16.5582 16.4345 13.2175 16.4345 10.3209C16.4347 10.2264 16.4328 10.1319 16.4289 10.0375C16.8473 9.72502 17.2067 9.34057 17.4905 8.90215C17.1032 9.07951 16.691 9.19626 16.2683 9.24831C16.716 8.96987 17.048 8.53915 17.2034 8.03538C16.7877 8.28998 16.3306 8.46992 15.8529 8.56708C15.657 8.34972 15.4177 8.17582 15.1504 8.05658C14.8831 7.93735 14.5939 7.87541 14.3012 7.87477Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.2692 7.5C9.53479 7.5 8.83042 7.79176 8.31109 8.31109C7.79176 8.83042 7.5 9.53479 7.5 10.2692V13.7308C7.5 14.4652 7.79176 15.1696 8.31109 15.6889C8.83042 16.2082 9.53479 16.5 10.2692 16.5H13.7308C14.4652 16.5 15.1696 16.2082 15.6889 15.6889C16.2082 15.1696 16.5 14.4652 16.5 13.7308V10.2692C16.5 9.53479 16.2082 8.83042 15.6889 8.31109C15.1696 7.79176 14.4652 7.5 13.7308 7.5H10.2692ZM14.0566 9.39138C14.0535 9.31558 14.0658 9.23994 14.0927 9.16901C14.1196 9.09807 14.1606 9.0333 14.2131 8.97858C14.2656 8.92386 14.3287 8.88032 14.3985 8.85058C14.4683 8.82084 14.5434 8.80551 14.6192 8.80551C14.6951 8.80551 14.7702 8.82084 14.84 8.85058C14.9098 8.88032 14.9728 8.92386 15.0254 8.97858C15.0779 9.0333 15.1189 9.09807 15.1457 9.16901C15.1726 9.23994 15.1849 9.31558 15.1818 9.39138C15.176 9.53666 15.1141 9.67402 15.0092 9.77473C14.9044 9.87543 14.7646 9.93167 14.6192 9.93167C14.4738 9.93167 14.3341 9.87543 14.2292 9.77473C14.1244 9.67402 14.0625 9.53666 14.0566 9.39138ZM12.0055 14.2505C11.4087 14.2505 10.8363 14.0134 10.4142 13.5913C9.99218 13.1693 9.75508 12.5969 9.75508 12C9.75508 11.4031 9.99218 10.8307 10.4142 10.4087C10.8363 9.98664 11.4087 9.74954 12.0055 9.74954C12.6024 9.74954 13.1748 9.98664 13.5969 10.4087C14.0189 10.8307 14.256 11.4031 14.256 12C14.256 12.5969 14.0189 13.1693 13.5969 13.5913C13.1748 14.0134 12.6024 14.2505 12.0055 14.2505ZM12 13.5102C12.3978 13.5102 12.7794 13.3521 13.0607 13.0708C13.342 12.7895 13.5 12.408 13.5 12.0102C13.5 11.6123 13.342 11.2308 13.0607 10.9495C12.7794 10.6682 12.3978 10.5102 12 10.5102C11.6022 10.5102 11.2206 10.6682 10.9393 10.9495C10.658 11.2308 10.5 11.6123 10.5 12.0102C10.5 12.408 10.658 12.7895 10.9393 13.0708C11.2206 13.3521 11.6022 13.5102 12 13.5102Z" fill="#0A2342" />
                            </svg>
                        </div>
                        <p className='py-[20px]'>Erik Ranberg, Certified Federal Retirement Consultant <br /> (FRCSM) and Marine Veteran, has a unique ability to  <br /> through the "fancy speak" and help you understand the com</p>

                        <p>See More</p>
                        <div className='mt-[20px] '>
                            <button className="btn bg-[#28A745] text-white p-[4px_4px_4px_20px] rounded-[48.857px] gap-[10px] w-[198px] h-[48px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Free consultation
                                <div className=' bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[40px] h-[40px] flex justify-center items-center rounded-[79.714px] p-[7px_7.07px_7px_6.93px'><svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                                    <path d="M22.3253 5.41602V16.2493C22.3253 16.6978 21.9613 17.0618 21.5128 17.0618C21.0643 17.0618 20.7003 16.6978 20.7003 16.2493V7.37797L8.00365 20.0746C7.84548 20.2328 7.63745 20.3129 7.42945 20.3129C7.22145 20.3129 7.01342 20.2339 6.85525 20.0746C6.53783 19.7572 6.53783 19.2426 6.85525 18.9252L19.5519 6.22852H10.6794C10.2309 6.22852 9.86695 5.86452 9.86695 5.41602C9.86695 4.96752 10.2309 4.60352 10.6794 4.60352H21.5128C21.6189 4.60352 21.7242 4.6253 21.8238 4.66646C22.0221 4.7488 22.1802 4.90697 22.2637 5.1063C22.3037 5.20489 22.3253 5.30985 22.3253 5.41602Z" fill="#28A745" />
                                </svg></div>

                            </button>
                        </div>
                    </div>



                </div>
              
                <div className='flex gap-[18px] bg-[#F8F9FA] rounded-[12px]'>

                    <div><img src="../../../public/m1.png" className='lg:w-[214px] lg:h-[321px] rounded-[18px] p-[12px]' alt="" srcset="" /></div>

                    <div>
                        <p className=' text-[20px] font-bold'>Name: Erik Ranberg</p>
                        <p className='italic text-[16px] py-[8px_20px]'>Title: Certified Federal Retirement Consultant</p>
                        <div className='bg-[#F8F9FA] flex gap-[8px]'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.8092 9.252V10.5268H9.74954L9.75138 12.4532L11.0215 12.4385V16.6874H12.9295V12.4385H14.4129L14.6252 10.5277H12.9295V9.46523C12.9295 9.16246 12.9997 9.04062 13.3542 9.04062H14.6252L14.6031 7.21846C14.6031 7.21846 14.0843 7.12523 13.2738 7.12523C11.496 7.12523 10.8092 8.196 10.8092 9.252Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM14.3012 7.87477C13.1262 7.87477 12.1745 8.85692 12.1745 10.0671C12.1745 10.2388 12.1929 10.4058 12.2298 10.5665C10.4622 10.4751 8.89569 9.60277 7.84708 8.27631C7.65744 8.61263 7.55822 8.99236 7.55908 9.37846C7.55908 10.1382 7.93385 10.8092 8.50523 11.2025C8.16638 11.1915 7.83544 11.0973 7.54154 10.9283V10.956C7.54154 12.0175 8.27446 12.9037 9.24738 13.1058C8.93468 13.1931 8.60586 13.2058 8.28738 13.1428C8.55692 14.0132 9.34246 14.6474 10.2729 14.6658C9.83618 15.0209 9.33233 15.2842 8.7915 15.4401C8.25067 15.5961 7.68395 15.6413 7.12523 15.5732C8.09101 16.2153 9.22488 16.5579 10.3846 16.5582C14.2957 16.5582 16.4345 13.2175 16.4345 10.3209C16.4347 10.2264 16.4328 10.1319 16.4289 10.0375C16.8473 9.72502 17.2067 9.34057 17.4905 8.90215C17.1032 9.07951 16.691 9.19626 16.2683 9.24831C16.716 8.96987 17.048 8.53915 17.2034 8.03538C16.7877 8.28998 16.3306 8.46992 15.8529 8.56708C15.657 8.34972 15.4177 8.17582 15.1504 8.05658C14.8831 7.93735 14.5939 7.87541 14.3012 7.87477Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.2692 7.5C9.53479 7.5 8.83042 7.79176 8.31109 8.31109C7.79176 8.83042 7.5 9.53479 7.5 10.2692V13.7308C7.5 14.4652 7.79176 15.1696 8.31109 15.6889C8.83042 16.2082 9.53479 16.5 10.2692 16.5H13.7308C14.4652 16.5 15.1696 16.2082 15.6889 15.6889C16.2082 15.1696 16.5 14.4652 16.5 13.7308V10.2692C16.5 9.53479 16.2082 8.83042 15.6889 8.31109C15.1696 7.79176 14.4652 7.5 13.7308 7.5H10.2692ZM14.0566 9.39138C14.0535 9.31558 14.0658 9.23994 14.0927 9.16901C14.1196 9.09807 14.1606 9.0333 14.2131 8.97858C14.2656 8.92386 14.3287 8.88032 14.3985 8.85058C14.4683 8.82084 14.5434 8.80551 14.6192 8.80551C14.6951 8.80551 14.7702 8.82084 14.84 8.85058C14.9098 8.88032 14.9728 8.92386 15.0254 8.97858C15.0779 9.0333 15.1189 9.09807 15.1457 9.16901C15.1726 9.23994 15.1849 9.31558 15.1818 9.39138C15.176 9.53666 15.1141 9.67402 15.0092 9.77473C14.9044 9.87543 14.7646 9.93167 14.6192 9.93167C14.4738 9.93167 14.3341 9.87543 14.2292 9.77473C14.1244 9.67402 14.0625 9.53666 14.0566 9.39138ZM12.0055 14.2505C11.4087 14.2505 10.8363 14.0134 10.4142 13.5913C9.99218 13.1693 9.75508 12.5969 9.75508 12C9.75508 11.4031 9.99218 10.8307 10.4142 10.4087C10.8363 9.98664 11.4087 9.74954 12.0055 9.74954C12.6024 9.74954 13.1748 9.98664 13.5969 10.4087C14.0189 10.8307 14.256 11.4031 14.256 12C14.256 12.5969 14.0189 13.1693 13.5969 13.5913C13.1748 14.0134 12.6024 14.2505 12.0055 14.2505ZM12 13.5102C12.3978 13.5102 12.7794 13.3521 13.0607 13.0708C13.342 12.7895 13.5 12.408 13.5 12.0102C13.5 11.6123 13.342 11.2308 13.0607 10.9495C12.7794 10.6682 12.3978 10.5102 12 10.5102C11.6022 10.5102 11.2206 10.6682 10.9393 10.9495C10.658 11.2308 10.5 11.6123 10.5 12.0102C10.5 12.408 10.658 12.7895 10.9393 13.0708C11.2206 13.3521 11.6022 13.5102 12 13.5102Z" fill="#0A2342" />
                            </svg>
                        </div>
                        <p className='py-[20px]'>Erik Ranberg, Certified Federal Retirement Consultant <br /> (FRCSM) and Marine Veteran, has a unique ability to  <br /> through the "fancy speak" and help you understand the com</p>

                        <p>See More</p>
                        <div className='mt-[20px] '>
                            <button className="btn bg-[#28A745] text-white p-[4px_4px_4px_20px] rounded-[48.857px] gap-[10px] w-[198px] h-[48px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Free consultation
                                <div className=' bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[40px] h-[40px] flex justify-center items-center rounded-[79.714px] p-[7px_7.07px_7px_6.93px'><svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                                    <path d="M22.3253 5.41602V16.2493C22.3253 16.6978 21.9613 17.0618 21.5128 17.0618C21.0643 17.0618 20.7003 16.6978 20.7003 16.2493V7.37797L8.00365 20.0746C7.84548 20.2328 7.63745 20.3129 7.42945 20.3129C7.22145 20.3129 7.01342 20.2339 6.85525 20.0746C6.53783 19.7572 6.53783 19.2426 6.85525 18.9252L19.5519 6.22852H10.6794C10.2309 6.22852 9.86695 5.86452 9.86695 5.41602C9.86695 4.96752 10.2309 4.60352 10.6794 4.60352H21.5128C21.6189 4.60352 21.7242 4.6253 21.8238 4.66646C22.0221 4.7488 22.1802 4.90697 22.2637 5.1063C22.3037 5.20489 22.3253 5.30985 22.3253 5.41602Z" fill="#28A745" />
                                </svg></div>

                            </button>
                        </div>
                    </div>



                </div>
              
                <div className='flex gap-[18px] bg-[#F8F9FA] rounded-[12px]'>

                    <div><img src="../../../public/m1.png" className='lg:w-[214px] lg:h-[321px] rounded-[18px] p-[12px]' alt="" srcset="" /></div>

                    <div>
                        <p className=' text-[20px] font-bold'>Name: Erik Ranberg</p>
                        <p className='italic text-[16px] py-[8px_20px]'>Title: Certified Federal Retirement Consultant</p>
                        <div className='bg-[#F8F9FA] flex gap-[8px]'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.8092 9.252V10.5268H9.74954L9.75138 12.4532L11.0215 12.4385V16.6874H12.9295V12.4385H14.4129L14.6252 10.5277H12.9295V9.46523C12.9295 9.16246 12.9997 9.04062 13.3542 9.04062H14.6252L14.6031 7.21846C14.6031 7.21846 14.0843 7.12523 13.2738 7.12523C11.496 7.12523 10.8092 8.196 10.8092 9.252Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM14.3012 7.87477C13.1262 7.87477 12.1745 8.85692 12.1745 10.0671C12.1745 10.2388 12.1929 10.4058 12.2298 10.5665C10.4622 10.4751 8.89569 9.60277 7.84708 8.27631C7.65744 8.61263 7.55822 8.99236 7.55908 9.37846C7.55908 10.1382 7.93385 10.8092 8.50523 11.2025C8.16638 11.1915 7.83544 11.0973 7.54154 10.9283V10.956C7.54154 12.0175 8.27446 12.9037 9.24738 13.1058C8.93468 13.1931 8.60586 13.2058 8.28738 13.1428C8.55692 14.0132 9.34246 14.6474 10.2729 14.6658C9.83618 15.0209 9.33233 15.2842 8.7915 15.4401C8.25067 15.5961 7.68395 15.6413 7.12523 15.5732C8.09101 16.2153 9.22488 16.5579 10.3846 16.5582C14.2957 16.5582 16.4345 13.2175 16.4345 10.3209C16.4347 10.2264 16.4328 10.1319 16.4289 10.0375C16.8473 9.72502 17.2067 9.34057 17.4905 8.90215C17.1032 9.07951 16.691 9.19626 16.2683 9.24831C16.716 8.96987 17.048 8.53915 17.2034 8.03538C16.7877 8.28998 16.3306 8.46992 15.8529 8.56708C15.657 8.34972 15.4177 8.17582 15.1504 8.05658C14.8831 7.93735 14.5939 7.87541 14.3012 7.87477Z" fill="#0A2342" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 0C18.6277 0 24 5.37231 24 12C24 18.6277 18.6277 24 12 24C5.37231 24 0 18.6277 0 12C0 5.37231 5.37231 0 12 0ZM10.2692 7.5C9.53479 7.5 8.83042 7.79176 8.31109 8.31109C7.79176 8.83042 7.5 9.53479 7.5 10.2692V13.7308C7.5 14.4652 7.79176 15.1696 8.31109 15.6889C8.83042 16.2082 9.53479 16.5 10.2692 16.5H13.7308C14.4652 16.5 15.1696 16.2082 15.6889 15.6889C16.2082 15.1696 16.5 14.4652 16.5 13.7308V10.2692C16.5 9.53479 16.2082 8.83042 15.6889 8.31109C15.1696 7.79176 14.4652 7.5 13.7308 7.5H10.2692ZM14.0566 9.39138C14.0535 9.31558 14.0658 9.23994 14.0927 9.16901C14.1196 9.09807 14.1606 9.0333 14.2131 8.97858C14.2656 8.92386 14.3287 8.88032 14.3985 8.85058C14.4683 8.82084 14.5434 8.80551 14.6192 8.80551C14.6951 8.80551 14.7702 8.82084 14.84 8.85058C14.9098 8.88032 14.9728 8.92386 15.0254 8.97858C15.0779 9.0333 15.1189 9.09807 15.1457 9.16901C15.1726 9.23994 15.1849 9.31558 15.1818 9.39138C15.176 9.53666 15.1141 9.67402 15.0092 9.77473C14.9044 9.87543 14.7646 9.93167 14.6192 9.93167C14.4738 9.93167 14.3341 9.87543 14.2292 9.77473C14.1244 9.67402 14.0625 9.53666 14.0566 9.39138ZM12.0055 14.2505C11.4087 14.2505 10.8363 14.0134 10.4142 13.5913C9.99218 13.1693 9.75508 12.5969 9.75508 12C9.75508 11.4031 9.99218 10.8307 10.4142 10.4087C10.8363 9.98664 11.4087 9.74954 12.0055 9.74954C12.6024 9.74954 13.1748 9.98664 13.5969 10.4087C14.0189 10.8307 14.256 11.4031 14.256 12C14.256 12.5969 14.0189 13.1693 13.5969 13.5913C13.1748 14.0134 12.6024 14.2505 12.0055 14.2505ZM12 13.5102C12.3978 13.5102 12.7794 13.3521 13.0607 13.0708C13.342 12.7895 13.5 12.408 13.5 12.0102C13.5 11.6123 13.342 11.2308 13.0607 10.9495C12.7794 10.6682 12.3978 10.5102 12 10.5102C11.6022 10.5102 11.2206 10.6682 10.9393 10.9495C10.658 11.2308 10.5 11.6123 10.5 12.0102C10.5 12.408 10.658 12.7895 10.9393 13.0708C11.2206 13.3521 11.6022 13.5102 12 13.5102Z" fill="#0A2342" />
                            </svg>
                        </div>
                        <p className='py-[20px]'>Erik Ranberg, Certified Federal Retirement Consultant <br /> (FRCSM) and Marine Veteran, has a unique ability to  <br /> through the "fancy speak" and help you understand the com</p>

                        <p>See More</p>
                        <div className='mt-[20px] '>
                            <button className="btn bg-[#28A745] text-white p-[4px_4px_4px_20px] rounded-[48.857px] gap-[10px] w-[198px] h-[48px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                                Free consultation
                                <div className=' bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[40px] h-[40px] flex justify-center items-center rounded-[79.714px] p-[7px_7.07px_7px_6.93px'><svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                                    <path d="M22.3253 5.41602V16.2493C22.3253 16.6978 21.9613 17.0618 21.5128 17.0618C21.0643 17.0618 20.7003 16.6978 20.7003 16.2493V7.37797L8.00365 20.0746C7.84548 20.2328 7.63745 20.3129 7.42945 20.3129C7.22145 20.3129 7.01342 20.2339 6.85525 20.0746C6.53783 19.7572 6.53783 19.2426 6.85525 18.9252L19.5519 6.22852H10.6794C10.2309 6.22852 9.86695 5.86452 9.86695 5.41602C9.86695 4.96752 10.2309 4.60352 10.6794 4.60352H21.5128C21.6189 4.60352 21.7242 4.6253 21.8238 4.66646C22.0221 4.7488 22.1802 4.90697 22.2637 5.1063C22.3037 5.20489 22.3253 5.30985 22.3253 5.41602Z" fill="#28A745" />
                                </svg></div>

                            </button>
                        </div>
                    </div>



                </div>
              




            </div>

            <div className='bg-[#F8F9FA] p-[32px] rounded-[32px] mt-[100px] border border-[#E9E9EA] '>
                <h1 className=' lg:text-[56px] md:text-[35px] sm:text-[25px] text-[25px] font-bold  text-center font-bold mb-[48px]'>Your Concierge Wealth Team</h1>



                <div className=' lg:grid lg:grid-cols-2 md:grid md:grid-cols-1 sm:grid sm:grid-cols-1 grid grid-cols-1 gap-[32px]'>
                    <div className='p-[32px_24px] rounded-[24px] bg-[#F8F9FA] shadow-[14px_8px_19px_0_rgba(0,0,0,0.14)] '>
                        <h1 className=' lg:text-[40px] md:text-[30px] sm:text-[28px] text-[28px] text-center font-bold'>Senior Wealth Strategist</h1>
                        <h1 className=' py-[24px] text-center text-[#4A4C56]'>Tailored portfolio strategies for maximizing financial potential</h1>
                        <div className=" ">
                            <button className="text-[#28A745] hover:bg-green-200  flex font-bold justify-center gap-4 rounded-[8px] border border-[#28A745]  lg:px-6 lg:py-4 w-full ">
                                <ArrowIcon></ArrowIcon>
                                Schedule Strategy Session
                            </button>
                        </div>

                    </div>

                    <div className='p-[32px_24px] rounded-[24px] bg-[#F8F9FA]  shadow-[14px_8px_19px_0_rgba(0,0,0,0.14)]  '>
                        <h1 className=' lg:text-[40px] md:text-[30px] sm:text-[28px] text-center font-bold'>Senior Wealth Strategist</h1>
                        <h1 className=' py-[24px] text-center text-[#4A4C56]'>Tailored portfolio strategies for maximizing financial potential</h1>
                        <div className=" ">
                            <button className="text-[#28A745] hover:bg-green-200 flex font-bold justify-center gap-4 rounded-[8px] border border-[#28A745] shadow-[2px_4px_22px_0_rgba(0,0,0,0.06)] lg:px-6 lg:py-4 w-full ">
                                <ArrowIcon></ArrowIcon>
                                Schedule Strategy Session
                            </button>
                        </div>

                    </div>


                </div>
            </div>


        </div>
    );
};

export default Background;