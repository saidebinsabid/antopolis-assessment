import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const PartnerCarousel = () => {
  const partners = [
    { logo: "./s1.png" },
    { logo: "./s2.png" },
    { logo: "./s3png.png" },
    { logo: "./s4.png" },
    { logo: "./s5.png" },
    { logo: "./s6.png" },
  ];

  return (
    <div className="w-11/12 mx-auto mb-24 mt-28">
      <div className="relative px-4 sm:px-0">
        <p className="text-center text-red-800">Partner & Client</p>
        <h3 className="text-4xl font-semibold text-black text-center mb-6">
          We work with the best people
        </h3>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={2}
          slidesPerView={4}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {partners.map((org, index) => (
            <SwiperSlide key={index}>
              <div className="flex justify-center items-center">
                <img
                  src={org.logo}
                  alt="logo"
                  className="h-16 w-auto sm:h-32 object-contain filter grayscale contrast-125"
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PartnerCarousel;
