'use client'

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Logos() {

  const logos = [
    {
      img1: "/images/ac1.webp",
      img2: "/images/ac6.webp",
      h1: 52,
      w1: 275,
      h2: 46,
      w2: 281,
    },

    {
      img1: "/images/ac2.webp",
      img2: "/images/ac7.webp",
      h1: 83,
      w1: 171,
      h2: 56,
      w2: 208,
    },

    {
      img1: "/images/ac3.webp",
      img2: "/images/ac8.webp",
      h1: 82,
      w1: 177,
      h2: 29,
      w2: 205,
    },

    {
      img1: "/images/ac4.webp",
      img2: "/images/ac9.webp",
      h1: 70,
      w1: 179,
      h2: 30,
      w2: 245,
    },

    {
      img1: "/images/ac5.webp",
      img2: "/images/ac10.webp",
      h1: 106,
      w1: 105,
      h2: 108,
      w2: 120,
    },

    {
      img1: "/images/Deloitte.png",
      img2: "/images/KPMG.png",
      h1: 52,
      w1: 275,
      h2: 46,
      w2: 281,
    },
  ];

  return (
    <section className="logos">

      <div className="container">

        <Swiper
          modules={[Pagination, Autoplay]}
          className="logSlider"
          slidesPerView={5}
          spaceBetween={0}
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
            320: {
              slidesPerView: 3,
            },

            576: {
              slidesPerView: 5,
            },
          }}
        >

          {logos.map((item, index) => (

            <SwiperSlide key={index}>

              <div className="catCon">

                <figure>

                  <Image
                    loading="lazy"
                    height={item.h1}
                    width={item.w1}
                    src={item.img1}
                    className="img-fluid"
                    alt="Logo 1"
                  />

                </figure>

                <figure>

                  <Image
                    loading="lazy"
                    height={item.h2}
                    width={item.w2}
                    src={item.img2}
                    className="img-fluid"
                    alt="Logo 2"
                  />

                </figure>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}

export default Logos;