import React, { useState } from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [audienceOpen, setAudienceOpen] = useState(false);

  return (
    <div className="font-satoshi fixed w-full top-0 bg-white z-50 text-[#4A4C56]">
      <div className="flex items-center justify-between max-w-[1440px] mx-auto  py-3 sm:py-4 relative">
        {/* Logo */}
        <Link to="/">
          <img
            className="w-[140px] sm:w-[180px] md:w-[220px] lg:w-[220px] xl:w-full h-[52px] sm:h-[64px] md:h-[72px]"
            src="/logo-1.png"
            alt="logo"
          />
        </Link>

        {/* Center Button (md & lg only) */}
        <button className="hidden md:flex xl:hidden items-center border border-[#e5e5e5] rounded-[57px] bg-[#28A745] p-[4px_24px_4px_4px] gap-[8px] text-white text-sm sm:text-base mx-auto absolute left-1/2 transform -translate-x-1/2">
          <div className="rounded-full bg-white p-[8px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M18.3952 13.1277C17.1707 13.1277 15.9684 12.9362 14.8291 12.5597C14.2611 12.366 13.6144 12.5163 13.2438 12.8939L10.995 14.5915C8.38703 13.1994 6.78057 11.5934 5.40745 9.00505L7.0551 6.81484C7.48318 6.38734 7.63672 5.76286 7.45276 5.17693C7.07464 4.03161 6.88255 2.8299 6.88255 1.6049C6.88261 0.719948 6.16266 0 5.27776 0H1.60479C0.719948 0 0 0.719948 0 1.60479C0 11.7481 8.25198 20 18.3952 20C19.2801 20 20.0001 19.2801 20.0001 18.3952V14.7325C20 13.8477 19.2801 13.1277 18.3952 13.1277Z"
                fill="#28A745"
              />
            </svg>
          </div>
          Book Consultation
        </button>

        {/* Desktop Menu (xl only) */}
        <div className="hidden xl:flex gap-[16px] lg:gap-[32px] bg-[#F8F9FA] rounded-[30px] lg:rounded-[41px] px-6 py-2 lg:p-[16px_48px] text-[15px] lg:text-[18px] relative">
          <Link to="/service">
            <p className="cursor-pointer link link-hover">Service</p>
          </Link>

          {/* Explore Pages */}
          <div className="relative">
            <button
              onClick={() => setExploreOpen(!exploreOpen)}
              className="cursor-pointer flex items-center gap-[8px]"
            >
              Explore Pages
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="8"
                viewBox="0 0 14 8"
                fill="none"
                className={`transition-transform duration-300 ${exploreOpen ? "rotate-180" : "rotate-0"
                  }`}
              >
                <path
                  d="M7.33487 7.75023C7.12154 7.75023 6.90818 7.66859 6.74568 7.50609L0.912344 1.67276C0.58651 1.34693 0.58651 0.820208 0.912344 0.494375C1.23818 0.168542 1.7649 0.168542 2.09073 0.494375L7.33487 5.73852L12.579 0.494375C12.9048 0.168542 13.4316 0.168542 13.7574 0.494375C14.0832 0.820208 14.0832 1.34693 13.7574 1.67276L7.92406 7.50609C7.76156 7.66859 7.5482 7.75023 7.33487 7.75023Z"
                  fill="#475467"
                />
              </svg>
            </button>

            {exploreOpen && (
              <div className="absolute left-0 top-full mt-2 bg-white rounded-lg flex flex-col p-[10px] w-[200px] text-sm md:text-[15px] text-[#4A4C56] z-50 shadow-xl/30">
                <Link to="/about">
                  <p className="p-2 hover:bg-gray-100 rounded">About Us</p>
                </Link>
                <Link to="/team">
                  <p className="p-2 hover:bg-gray-100 rounded">Our Team</p>
                </Link>
                <Link to="/software">
                  <p className="p-2 hover:bg-gray-100 rounded">Software</p>
                </Link>
                <Link to="/advisorlocator">
                  <p className="p-2 hover:bg-gray-100 rounded">
                    Advisor Locator
                  </p>
                </Link>
                <Link to="/Who-we-serve">
                  <p className="p-2 hover:bg-gray-100 rounded">Who We Serve</p>
                </Link>
                <Link to="/Reviews">
                  <p className="p-2 hover:bg-gray-100 rounded">Reviews</p>
                </Link>
              </div>
            )}
          </div>

          <Link to="/PublicServ-Private-Wealth">
            <p className="cursor-pointer link link-hover">
              PublicServ Private Wealth
            </p>
          </Link>

          {/* Audience Specific */}
          <div className="relative">
            <button
              onClick={() => setAudienceOpen(!audienceOpen)}
              className="cursor-pointer flex items-center gap-[8px]"
            >
              Audience Specific
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="8"
                viewBox="0 0 14 8"
                fill="none"
                className={`transition-transform duration-300 ${audienceOpen ? "rotate-180" : "rotate-0"
                  }`}
              >
                <path
                  d="M7.33487 7.75023C7.12154 7.75023 6.90818 7.66859 6.74568 7.50609L0.912344 1.67276C0.58651 1.34693 0.58651 0.820208 0.912344 0.494375C1.23818 0.168542 1.7649 0.168542 2.09073 0.494375L7.33487 5.73852L12.579 0.494375C12.9048 0.168542 13.4316 0.168542 13.7574 0.494375C14.0832 0.820208 14.0832 1.34693 13.7574 1.67276L7.92406 7.50609C7.76156 7.66859 7.5482 7.75023 7.33487 7.75023Z"
                  fill="#475467"
                />
              </svg>
            </button>

            {audienceOpen && (
              <div className="absolute left-0 top-full mt-2 rounded-[12px] bg-white flex flex-col p-[10px] w-[200px] text-sm md:text-[15px] z-50 shadow-xl/30">
                <Link to="/Education">
                  <p className="p-2 hover:bg-gray-100 rounded">Education</p>
                </Link>
                <Link to="/doctors">
                  <p className="p-2 hover:bg-gray-100 rounded">Nurse</p>
                </Link>
                <Link to="/engineers">
                  <p className="p-2 hover:bg-gray-100 rounded">Healthcare</p>
                </Link>
                <Link to="/local-heroes">
                  <p className="p-2 hover:bg-gray-100 rounded">
                    Other Local Heroes
                  </p>
                </Link>
                <Link to="/small-business">
                  <p className="p-2 hover:bg-gray-100 rounded">
                    Small Business Owner
                  </p>
                </Link>
              </div>
            )}
          </div>

          <Link to="/contact">
            <p className="cursor-pointer link link-hover">Contact Us</p>
          </Link>
        </div>

        {/* Desktop Button (xl only) */}
        <button className="hidden xl:flex items-center border border-[#e5e5e5] rounded-[57px] md:p-[4px_24px_4px_4px] bg-[#28A745] px-6 py-2 gap-[10px] text-white text-base">
          <div className="rounded-full bg-white p-[10px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M18.3952 13.1277C17.1707 13.1277 15.9684 12.9362 14.8291 12.5597C14.2611 12.366 13.6144 12.5163 13.2438 12.8939L10.995 14.5915C8.38703 13.1994 6.78057 11.5934 5.40745 9.00505L7.0551 6.81484C7.48318 6.38734 7.63672 5.76286 7.45276 5.17693C7.07464 4.03161 6.88255 2.8299 6.88255 1.6049C6.88261 0.719948 6.16266 0 5.27776 0H1.60479C0.719948 0 0 0.719948 0 1.60479C0 11.7481 8.25198 20 18.3952 20C19.2801 20 20.0001 19.2801 20.0001 18.3952V14.7325C20 13.8477 19.2801 13.1277 18.3952 13.1277Z"
                fill="#28A745"
              />
            </svg>
          </div>
          Book Consultation
        </button>

        {/* Hamburger (lg, md, sm) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="xl:hidden flex justify-center items-center w-8 h-8 relative"
        >
          <span
            className={`absolute w-6 h-[2px] bg-black transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-2"
              }`}
          ></span>
          <span
            className={`absolute w-6 h-[2px] bg-black transition-opacity duration-300 ${menuOpen ? "opacity-0" : "opacity-100"
              }`}
          ></span>
          <span
            className={`absolute w-6 h-[2px] bg-black transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-2"
              }`}
          ></span>
        </button>

        {/* Mobile/Tablet Menu */}
        {menuOpen && (
          <div className="absolute top-[65px] sm:top-[72px] left-0 w-full bg-white shadow-md flex flex-col items-start gap-2 py-4 px-6 xl:hidden z-50 text-sm sm:text-base">
            <Link to="/service">
              <p className="cursor-pointer">Service</p>
            </Link>

            {/* Explore Pages */}
            <div className="w-full">
              <button
                onClick={() => setExploreOpen(!exploreOpen)}
                className="flex justify-between items-center w-full"
              >
                <span>Explore Pages</span>
                <span>{exploreOpen ? <svg xmlns="http://www.w3.org/2000/svg" width="14" height="8" viewBox="0 0 14 8" fill="none">
                  <path d="M6.83487 7.75023C6.62154 7.75023 6.40818 7.66859 6.24568 7.50609L0.412344 1.67276C0.0865104 1.34693 0.0865104 0.820208 0.412344 0.494375C0.738177 0.168542 1.2649 0.168542 1.59073 0.494375L6.83487 5.73852L12.079 0.494375C12.4048 0.168542 12.9316 0.168542 13.2574 0.494375C13.5832 0.820208 13.5832 1.34693 13.2574 1.67276L7.42406 7.50609C7.26156 7.66859 7.0482 7.75023 6.83487 7.75023Z" fill="#475467" />
                </svg> : <svg xmlns="http://www.w3.org/2000/svg" width="14" height="8" viewBox="0 0 14 8" fill="none">
                  <path d="M6.83487 7.75023C6.62154 7.75023 6.40818 7.66859 6.24568 7.50609L0.412344 1.67276C0.0865104 1.34693 0.0865104 0.820208 0.412344 0.494375C0.738177 0.168542 1.2649 0.168542 1.59073 0.494375L6.83487 5.73852L12.079 0.494375C12.4048 0.168542 12.9316 0.168542 13.2574 0.494375C13.5832 0.820208 13.5832 1.34693 13.2574 1.67276L7.42406 7.50609C7.26156 7.66859 7.0482 7.75023 6.83487 7.75023Z" fill="#475467" />
                </svg>}</span>
              </button>
              {exploreOpen && (
                <div className="flex flex-col ml-4 mt-2 gap-2">
                  <Link to="/about"><p>About Us</p></Link>
                  <Link to="/team"><p>Our Team</p></Link>
                  <Link to="/software"><p>Software</p></Link>
                  <Link to="/advisorlocator"><p>Advisor Locator</p></Link>
                  <Link to="/Who-we-serve"><p>Who We Serve</p></Link>
                  <Link to="/Reviews"><p>Reviews</p></Link>
                </div>
              )}
            </div>

            <Link to="/PublicServ-Private-Wealth">
              <p className="cursor-pointer">PublicServ Private Wealth</p>
            </Link>

            {/* Audience Specific */}
            <div className="w-full">
              <button
                onClick={() => setAudienceOpen(!audienceOpen)}
                className="flex justify-between items-center w-full"
              >
                <span>Audience Specific</span>
                <span>{audienceOpen ? <svg xmlns="http://www.w3.org/2000/svg" width="14" height="8" viewBox="0 0 14 8" fill="none">
  <path d="M6.83487 7.75023C6.62154 7.75023 6.40818 7.66859 6.24568 7.50609L0.412344 1.67276C0.0865104 1.34693 0.0865104 0.820208 0.412344 0.494375C0.738177 0.168542 1.2649 0.168542 1.59073 0.494375L6.83487 5.73852L12.079 0.494375C12.4048 0.168542 12.9316 0.168542 13.2574 0.494375C13.5832 0.820208 13.5832 1.34693 13.2574 1.67276L7.42406 7.50609C7.26156 7.66859 7.0482 7.75023 6.83487 7.75023Z" fill="#475467"/>
</svg> : <svg xmlns="http://www.w3.org/2000/svg" width="14" height="8" viewBox="0 0 14 8" fill="none">
  <path d="M6.83487 7.75023C6.62154 7.75023 6.40818 7.66859 6.24568 7.50609L0.412344 1.67276C0.0865104 1.34693 0.0865104 0.820208 0.412344 0.494375C0.738177 0.168542 1.2649 0.168542 1.59073 0.494375L6.83487 5.73852L12.079 0.494375C12.4048 0.168542 12.9316 0.168542 13.2574 0.494375C13.5832 0.820208 13.5832 1.34693 13.2574 1.67276L7.42406 7.50609C7.26156 7.66859 7.0482 7.75023 6.83487 7.75023Z" fill="#475467"/>
</svg>}</span>
              </button>
              {audienceOpen && (
                <div className="flex flex-col ml-4 mt-2 gap-2">
                  <Link to="/Education"><p>Education</p></Link>
                  <Link to="/doctors"><p>Nurse</p></Link>
                  <Link to="/engineers"><p>Healthcare</p></Link>
                  <Link to="/local-heroes"><p>Other Local Heroes</p></Link>
                  <Link to="/small-business"><p>Small Business Owner</p></Link>
                </div>
              )}
            </div>

            <Link to="/contact">
              <p className="cursor-pointer">Contact Us</p>
            </Link>
            <button className="flex items-center border border-[#e5e5e5] rounded-[57px] bg-[#28A745] p-[4px_24px_4px_4px] gap-[10px] text-white text-base sm:flex md:hidden lg:hidden xl:hidden">
              <div className="rounded-full bg-white p-[10px]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M18.3952 13.1277C17.1707 13.1277 15.9684 12.9362 14.8291 12.5597C14.2611 12.366 13.6144 12.5163 13.2438 12.8939L10.995 14.5915C8.38703 13.1994 6.78057 11.5934 5.40745 9.00505L7.0551 6.81484C7.48318 6.38734 7.63672 5.76286 7.45276 5.17693C7.07464 4.03161 6.88255 2.8299 6.88255 1.6049C6.88261 0.719948 6.16266 0 5.27776 0H1.60479C0.719948 0 0 0.719948 0 1.60479C0 11.7481 8.25198 20 18.3952 20C19.2801 20 20.0001 19.2801 20.0001 18.3952V14.7325C20 13.8477 19.2801 13.1277 18.3952 13.1277Z"
                    fill="#28A745"
                  />
                </svg>
              </div>
              Book Consultation
            </button>

          </div>
        )}
      </div>
    </div>
  );
};

export default Nav;
