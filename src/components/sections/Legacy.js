'use client'

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "../../styles/sections/legacy.css";

export default function Legacy() {

  const legacyData = [
    {
      id: 1,
      image: "/images/la2.webp",
      title: "in the Management Category",
      logo: "/images/lai1.webp",
    },

    {
      id: 2,
      image: "/images/la1.webp",
      title: "All India as India’s Best B-Schools",
      logo: "/images/lai2.webp",
    },

    {
      id: 3,
      image: "/images/top.png",
      title: "Band Globally Ranked in THE",
      logo: "/images/time.png",
    },

    {
      id: 4,
      image: "/images/dia.png",
      title: "Overall University Rating",
      logo: "/images/qs.png",
    },
  ];

  return (
    <section className="legacy">

      <div className="container">

        <div className="row">

          <div className="col-lg-4">

            <div className="heading">

              <h2>
                A Legacy
                <br />
                Defined by
                <br />
                Credibility
              </h2>

            </div>

          </div>

          <div className="col-lg-8">

            <Swiper
              modules={[Navigation]}
              spaceBetween={20}
              slidesPerView={1}
              loop={true}
              navigation={{
                nextEl: ".swiper-button-next1",
                prevEl: ".swiper-button-prev1",
              }}
              breakpoints={{
                768: {
                  slidesPerView: 2,
                },
              }}
              className="legaSlider"
            >

              {legacyData.map((item) => (

                <SwiperSlide key={item.id}>

                  <div className="legCon">

                    <figure>

                      <Image
                        src={item.image}
                        className="img-fluid"
                        alt="legacy"
                        loading="lazy"
                        width={400}
                        height={400}
                      />

                    </figure>

                    <h3>
                      {item.title.split("<br>").map((line, index) => (
                        <span key={index}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </h3>

                    <figure>

                      <Image
                        src={item.logo}
                        className="img-fluid"
                        alt="logo"
                        loading="lazy"
                        width={200}
                        height={100}
                      />

                    </figure>

                  </div>

                </SwiperSlide>

              ))}

            </Swiper>

          </div>

        </div>

        <div className="catArrow">

          <div className="swiper-button-prev1">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z"></path>
            </svg>

          </div>

          <div className="swiper-button-next1">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z"></path>
            </svg>

          </div>

        </div>

      </div>

    </section>
  );
}