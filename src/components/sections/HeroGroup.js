'use client'

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "../../styles/sections/herogroup.css";

const heroData = [
  {
    image: "/images/hero1.webp",
  },

  {
    image: "/images/hero2.webp",
  },

  {
    image: "/images/hero3.webp",
  },

  {
    image: "/images/hero4.webp",
  },

  {
    image: "/images/le-2.webp",
  },

  {
    image: "/images/le-4.webp",
  },

  {
    image: "/images/le-8.webp",
  },

  {
    image: "/images/le-9.webp",
    last: true,
  },
];

export default function HeroGroupSection() {

  return (
    <section className="hero-group">

      <div className="container">

        <div className="hero-bor">

          <div className="heading text-center">

            <h2>
              <span>A Hero Group Initiative</span>
            </h2>

          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={2}
            loop={true}
            speed={1000}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              576: {
                slidesPerView: 3,
              },

              768: {
                slidesPerView: 4,
              },

              992: {
                slidesPerView: 5,
              },
            }}
            className="heroSlider"
          >

            {heroData.map((item, index) => (

              <SwiperSlide key={index}>

                <div className={item.last ? "last" : ""}>

                  <figure>

                    <Image
                      src={item.image}
                      alt="hero-img"
                      className="img-fluid"
                      loading="lazy"
                      width={300}
                      height={200}
                    />

                  </figure>

                </div>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>

      </div>

    </section>
  );
}