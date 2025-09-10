import React from 'react';

const Footer = () => {
  return (
    <div className='max-w-[1440px] font-satoshi mx-auto gap-[60px]  bg-white  text-[#1E1E1E] px-4 '>
      <div className="divider"><svg xmlns="http://www.w3.org/2000/svg" width="60" height="90" viewBox="0 0 57 93" fill="none">
        <path d="M51.2483 92.0841C51.847 92.6566 52.7965 92.6354 53.3691 92.0367C53.9416 91.438 53.9204 90.4885 53.3217 89.9159L52.285 91L51.2483 92.0841ZM14.9824 1.21424C14.5484 0.508572 13.6246 0.288311 12.9189 0.722271L1.41936 7.79408C0.713688 8.22804 0.493423 9.15189 0.927383 9.85755C1.36135 10.5632 2.2852 10.7835 2.99087 10.3495L13.2127 4.06348L19.4987 14.2853C19.9327 14.991 20.8566 15.2112 21.5622 14.7773C22.2679 14.3433 22.4882 13.4195 22.0542 12.7138L14.9824 1.21424ZM52.285 91L53.3217 89.9159C29.6461 67.2748 30.6392 45.5312 37.1433 32.822C40.4577 26.3454 45.1031 22.3649 48.5947 21.4537C50.2791 21.0141 51.5077 21.3167 52.3405 22.1229C53.2359 22.9898 54 24.7443 54 27.8909L55.5 27.8909L57 27.8909C57 24.3625 56.1566 21.6417 54.4272 19.9675C52.6353 18.2327 50.2218 17.9285 47.8372 18.5509C43.1908 19.7635 37.9902 24.5819 34.4727 31.4553C27.3128 45.446 26.6985 68.607 51.2483 92.0841L52.285 91ZM55.5 27.8909L54 27.8909C54 36.8665 50.9197 41.7841 46.9103 43.9106C42.8242 46.0778 37.2433 45.6399 31.6782 42.7423C20.5913 36.9696 10.5115 21.8608 15.1638 2.34787L13.7047 2L12.2456 1.65212C7.25269 22.5938 18.0706 39.0395 30.2927 45.4032C36.382 48.5738 43.0584 49.3495 48.316 46.5609C53.6502 43.7318 57 37.5244 57 27.8909L55.5 27.8909Z" fill="#0A2342" />
      </svg></div>
      <div className=' xl:flex mt-[56px] gap-[56px]'>
        <div className=' w-[86%]'>
          <img src="../../public/logo-1.png" className='w-[336px] h-[72px]' alt="" srcset="" />
          <p className=' xl:text-[18px] font-medium'>Guided by expertise. Dedicated to your service.</p>
          <p className=' font-medium'>IMPORTANT DISCLAIMER</p>
          <p className=' py-[20px]'>
            Your Financial Future, Our Priority</p>
          <p className='text-[#1E1E1E] text-[16px]' >At PublicServ Wealth Group LLC, we believe in empowering you with choice, flexibility, and
            transparency. While are not a fiduciary, this allows us to offer a broader range of
            strategies, including insurance-based solutions with guarantees and alternative options, tailored to your unique goals.</p>

          <p className=' py-[20px] text-[16px]'>Fiduciary advice (while held to strict standards) may involve market risk or tax complexities.
            Our approach prioritizes your control, with clear explanations of costs, benefits, and trade-offs, so you decide what's best for you.
            For comprehensive planning, consult a tax/legal professional or fiduciary.</p>

          <p>Guarantees subject to the claims-paying ability of the issuing insurer. Insurance products
            offered through PublicServ Wealth Group LLC. License #6016374. Not endorsed by any
            government entity.</p>
          <div className=' flex gap-[10px] mt-[42px]'>
            <img src="../../public/Vector.svg" alt="" srcset="" />
            <img src="../../public/Vector.svg" alt="" srcset="" />
            <img src="../../public/Vector.svg" alt="" srcset="" />
            <img src="../../public/Vector.svg" alt="" srcset="" />
          </div>
        </div>
        <div className=' xl:grid xl:grid-cols-3 xl:gap-46'>
          <div>
            <p className=' xl:text-[20px] font-bold'>Quick Links</p>
            <p className=' mt-[28px]'>Service</p>
            <p className=' py-[24px]'>Who We Serve</p>
            <p>Software</p>
            <p className=' py-[24px] text-[16px]'>PublicServ Private Wealth</p>
            <p>Contact Us</p>
          </div>
          <div>
            <p className=' xl:text-[20px] font-bold xl:mb-[28px] md:mb-[20px] sm:mb-[20px] mb-[20px]'>Help Center</p>
            <p>Setup Guides</p>
            <p className=' py-[16px]'>FAQ</p>
            <p>Submit Form</p>
            <p className=' mt-[16px]'>Location</p>
          </div>
          <div>
            <p className=' xl:text-[20px] font-bold xl:mb-[28px] md:mb-[20px] sm:mb-[20px] mb-[20px]'>Resources</p>
            <p>Retirement Calculator</p>
            <p className=' py-[16px]'>Benefit Guides</p>
            <p className=' mt-[16px]'>PublicServ Software</p>
            <p className=' mt-[16px]  xl:text-[18px] font-bold'>Address </p>
            <p className=' '>8605 Santa Monica Blvd
              West Hollywood
              Ca 90069 United States </p>
            <p className=' mt-[16px]'>Contact Number</p>
            <p className=' mt-[16px]'>844-4WEALTH</p>
            <p className=' mt-[16px] font-bold'>Email address: </p>
            <p className=' mt-[16px] font-bold'>info@publicservwealth.com</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Footer;