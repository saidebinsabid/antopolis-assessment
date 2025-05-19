import React from "react";
import { IoMdPaperPlane } from "react-icons/io";
import { FaPinterestP } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { CiPhone } from "react-icons/ci";
import { CiMail } from "react-icons/ci";
import { IoTimeOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <div className="bg-[#880808]">
      <div className="w-10/12 mx-auto grid grid-cols-1 lg:grid-cols-4 py-12 gap-6 text-white">
        <div>
          <h1 className="text-xl font-bold mb-4">RESTAURANT</h1>
          <p className="text-sm mb-4">
            Subscribe our newsletter and <br /> get discount 25%off
          </p>
          <div className="join">
            <input
              type="text"
              placeholder="Enter Your Email"
              className="input input-bordered join-item"
            />
            <button className="btn bg-[#A52A2A] join-item text-white">
              {" "}
              <IoMdPaperPlane size={20} />
            </button>
          </div>

          <div className="flex gap-6 mt-2">
            <FaPinterestP size={20} className="text-[#E60023]" />
            <FaTwitter size={20} className="text-[#1DA1F2]" />
            <FaFacebook size={20} className="text-[#1877F2]" />
            <FaInstagram size={20} className="text-[#C13584]" />
            <FaYoutube size={20} className="text-[#FF0000]" />
          </div>
        </div>

        <div className="space-y-1">
          <h1 className="text-base font-bold mb-4">Contact Us</h1>
          <div className="flex items-center text-sm gap-2">
            <CiLocationOn size={20} />
            <p>3517 W. Gray St. Utica, Pennsylvania 57867</p>
          </div>
          <div className="flex items-center gap-2">
            <CiPhone size={20} />
            <p>(480) 555-0103</p>
          </div>
          <div className="flex items-center gap-2">
            <CiMail size={20} />
            <p>M.Alyaqout@4house.Co</p>
          </div>
          <div className="flex items-center gap-2">
            <IoTimeOutline size={20} />
            <p>Sun - Sat / 10:00 AM - 8:00 PM</p>
          </div>
        </div>

        <div className="space-y-1 text-sm lg:pl-26">
          <h1 className="text-base font-bold mb-4">Link</h1>
          <p>About Us</p>
          <p>Contact Us</p>
          <p>Our Menu</p>
          <p>Team</p>
          <p>FAQ</p>
        </div>

        <div>
          <h1 className="font-bold mb-4">Instagram Gallery</h1>
          <div className="grid grid-cols-3 gap-0.5">
            <img
              src="/f1.jpg"
              alt="gallery"
              className="w-full h-20 object-cover block"
            />
            <img
              src="/f2.jpg"
              alt="gallery"
              className="w-full h-20 object-cover block"
            />
            <img
              src="/f3.jpg"
              alt="gallery"
              className="w-full h-20 object-cover block"
            />
            <img
              src="/f4.jpg"
              alt="gallery"
              className="w-full h-20 object-cover block"
            />
            <img
              src="/f5.jpg"
              alt="gallery"
              className="w-full h-20 object-cover block"
            />
            <img
              src="/f6.jpg"
              alt="gallery"
              className="w-full h-20 object-cover block"
            />
          </div>
        </div>
      </div>
      <div className="bg-[#A52A2A] w-full py-4">
        <div className="max-w-screen-xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-white">
          <h1 className="mb-2 md:mb-0">
            Copyright © 2025. All rights reserved
          </h1>
          <div className="flex gap-4">
            <p className="cursor-pointer hover:underline">Privacy Policy</p>
            <p className="cursor-pointer hover:underline">Term of Use</p>
            <p className="cursor-pointer hover:underline">Partner</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
