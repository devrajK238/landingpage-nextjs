"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "../../styles/sections/spirit.css";

// Images Import
const spiritData = [
  {
    image: "/images/living.webp",
  },
  {
    image: "/images/hjfhg.jpg",
  },
];

export default function SpiritSection() {
  return (
    <section className="spirit">
      <div className="container">
        <div className="heading">
          <h2>
            The Living
            <br />
            Spirit
            <br />
            of BMU
          </h2>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".custom-prev5",
            nextEl: ".custom-next5",
          }}
          className="spSlider"
        >
          {spiritData.map((item, index) => (
            <SwiperSlide key={index}>
              <figure>
                <Image
                  src={item.image}
                  alt="Living"
                  className="img-fluid"
                  loading="lazy"
                  width={500}
                  height={500}
                />
              </figure>
            </SwiperSlide>
          ))}

          <div className="catArrow1">
            <div className="custom-prev5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z" />
              </svg>
            </div>

            <div className="custom-next5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z" />
              </svg>
            </div>
          </div>
        </Swiper>
      </div>
    </section>
  );
}
