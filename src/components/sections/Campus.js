'use client'

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";

import "../../styles/sections/campus.css";

export default function Campus() {

  const campusData = [
    {
      id: 1,
      image: "/images/cam1.webp",
      title: (
        <>
          Nanyang Technological
          <br />
          University (Singapore)
        </>
      ),
    },

    {
      id: 2,
      image: "/images/cam2.webp",
      title: (
        <>
          The London School
          <br />
          of Economics
          <br />
          and Political Science
        </>
      ),
    },

    {
      id: 3,
      image: "/images/cam3.webp",
      title: (
        <>
          University
          <br />
          of Leeds
        </>
      ),
    },

    {
      id: 4,
      image: "/images/cam4.webp",
      title: (
        <>
          University
          <br />
          of California,
          <br />
          San Diego
        </>
      ),
    },

    {
      id: 5,
      image: "/images/cam5.webp",
      title: (
        <>
          Universidad
          <br />
          María
          <br />
          Auxiliadora
        </>
      ),
    },
  ];

  return (
    <section className="campus">

      <div className="container">

        <div className="heading">

          <h2>
            A Campus Connected
            <br />
            to the World’s
            <br />
            Best Universities
          </h2>

          <p>
            Students engage with international universities to
            develop a broader perspective on business, learning
            within diverse academic and cultural contexts.
          </p>

        </div>

        <div className="row">

          <div className="col-lg-12">

            <Swiper
              modules={[EffectCoverflow, Navigation, Autoplay]}
              effect="coverflow"
              loop={true}
              slidesPerView="auto"
              centeredSlides={true}
              initialSlide={campusData.length - 1}
              navigation={{
                nextEl: ".custom-nextCt",
                prevEl: ".custom-prevCt",
              }}
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              coverflowEffect={{
                slideShadows: true,
                rotate: 0,
                stretch: 10,
                depth: 100,
                modifier: 6,
              }}
              breakpoints={{
                320: {},
                768: {},
                1024: {},
              }}
              className="cataSlider"
            >

              {campusData.map((item) => (

                <SwiperSlide key={item.id}>

                  <div className="catiCon">

                    <figure>

                      <Image
                        loading="lazy"
                        src={item.image}
                        className="img-fluid"
                        alt="Campus"
                        width={625}
                        height={760}
                      />

                    </figure>

                    <h3>{item.title}</h3>

                  </div>

                </SwiperSlide>

              ))}

            </Swiper>

          </div>

          <div className="catafArrow">

            <div className="custom-prevCt">

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z"></path>
              </svg>

            </div>

            <div className="custom-nextCt">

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

      </div>

    </section>
  );
}