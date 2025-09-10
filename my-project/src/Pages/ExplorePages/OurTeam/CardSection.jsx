// ExampleComponent.jsx
import React from 'react';
import profiles from './Teams.json';

const socialIcons = {
  facebook: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 0C18.6277 0..." fill="#0A2342" />
    </svg>
  ),
  twitter: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 0C18.6277 0..." fill="#0A2342" />
    </svg>
  ),
  instagram: (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 0C18.6277 0..." fill="#0A2342" />
    </svg>
  )
};

const ProfileCards = () => {
  return (
    <div className='grid grid-cols-2 gap-[24px] mt-[100px]'>
      {profiles.map((profile, index) => (
        <div key={index} className='flex gap-[18px] bg-[#F8F9FA] rounded-[12px] p-[12px]'>
          <div>
            <img src={profile.image} className='w-[214px] h-[321px] rounded-[18px]' alt={profile.name} />
          </div>
          <div>
            <p className='text-[20px] font-bold'>Name: {profile.name}</p>
            <p className='italic text-[16px] py-[8px_20px]'>Title: {profile.title}</p>
            <div className='bg-[#F8F9FA] flex gap-[8px]'>
              {profile.socials.map((platform, i) => (
                <span key={i}>{socialIcons[platform]}</span>
              ))}
            </div>
            <p className='mt-[20px]'>{profile.description}</p>
            <p className='font-bold'>See More</p>
            <div className='mt-[20px]'>
              <button className="btn bg-[#28A745] text-white p-[4px_4px_4px_20px] rounded-[48.857px] gap-[10px] w-[198px] h-[48px] flex-row justify-end hover:bg-[#3c8b4f] duration-300 group">
                Free consultation
                <div className='bg-[#fff] group-hover:bg-[#fff] group-hover:rotate-45 duration-300 w-[40px] h-[40px] flex justify-center items-center rounded-[79.714px] p-[7px_7.07px_7px_6.93px]'>
                  <svg xmlns="http://www.w3.org/2000/svg" width="27" height="26" viewBox="0 0 27 26" fill="none">
                    <path d="M22.3253 5.41602V16.2493C..." fill="#28A745" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileCards;
