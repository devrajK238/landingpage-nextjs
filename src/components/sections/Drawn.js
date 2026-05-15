'use client'

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "../../styles/sections/drawn.css";

const sliderData = [
  [
    {
      image: "/images/vineeta.webp",
      name: "Ms. Vineeta Tikekar",
      designation: (
        <>
          Former Head of Marketing
          <br />
          Standard Chartered
        </>
      ),
    },

    {
      image: "/images/aanam.webp",
      name: "Aanam Chashmawala",
      designation: (
        <>
          Founder, Wearified – India’s first
          <br />
          influencer-led, clean beauty brand
        </>
      ),
    },
  ],

  [
    {
      image: "/images/bulkit.webp",
      name: "Pulkit Marwaha",
      designation: (
        <>
          Assistant Manager
          <br />
          Deloitte
        </>
      ),
    },

    {
      image: "/images/nilay.webp",
      name: "Nilay Arun",
      designation: (
        <>
          Founder
          <br />
          Almo
        </>
      ),
    },
  ],

  [
    {
      image: "/images/vineeta.webp",
      name: "Ms. Vineeta Tikekar",
      designation: (
        <>
          Former Head of Marketing
          <br />
          Standard Chartered
        </>
      ),
    },

    {
      image: "/images/aanam.webp",
      name: "Aanam Chashmawala",
      designation: (
        <>
          Founder, Wearified – India’s first
          <br />
          influencer-led, clean beauty brand
        </>
      ),
    },
  ],

  [
    {
      image: "/images/bulkit.webp",
      name: "Pulkit Marwaha",
      designation: (
        <>
          Assistant Manager
          <br />
          Deloitte
        </>
      ),
    },

    {
      image: "/images/nilay.webp",
      name: "Nilay Arun",
      designation: (
        <>
          Founder
          <br />
          Almo
        </>
      ),
    },
  ],
];

function Drawn() {
  return (
    <section className="drawn">

      <div className="container">

        <div className="heading text-center">

          <h2>
            Drawn from the World’s Best.
            <br />
            Delivered at BMU
          </h2>

          <p>
            BMU brings together internationally trained faculty and industry
            experts to guide your journey with
            <br />
            insight that goes beyond the classroom.
          </p>

        </div>

        <div className="row">

          <div className="col-lg-4">

            <div className="drn">

              <div className="item">

                <h4>200+ Industry Leaders</h4>

                <p>
                  CXOs and senior professionals across
                  <br />
                  global and Indian organisations
                </p>

              </div>

              <div className="item">

                <h4>Cross-Sector Industry Exposure</h4>

                <p>
                  Consulting | Finance | Technology
                  <br />
                  | Startups
                </p>

              </div>

              <div className="item">

                <h4>AI for financial analysis</h4>

                <p>
                  EY | PwC | KPMG | Goldman Sachs |
                  <br />
                  JP Morgan
                </p>

              </div>

              <div className="item">

                <h4>Leadership-Led Sessions</h4>

                <p>
                  Delivered by directors and senior
                  <br />
                  executives
                </p>

              </div>

            </div>

          </div>

          <div className="col-lg-8">

            <div className="dnwWrapper">

              <Swiper
                modules={[Navigation]}
                navigation={{
                  prevEl: ".custom-prev4",
                  nextEl: ".custom-next4",
                }}
                loop={true}
                spaceBetween={30}
                slidesPerView={2}
                className="dnwSlider"
              >

                {sliderData.map((group, index) => (

                  <SwiperSlide key={index}>

                    <div className="slideGrid">

                      {group.map((item, idx) => (

                        <div className="dnwCon" key={idx}>

                          <figure>

                            <Image
                              src={item.image}
                              alt={item.name}
                              className="img-fluid"
                              loading="lazy"
                              width={500}
                              height={500}
                            />

                          </figure>

                          <h4>{item.name}</h4>

                          <p>{item.designation}</p>

                        </div>

                      ))}

                    </div>

                  </SwiperSlide>

                ))}

              </Swiper>

              <div className="dnwArrow">

                <div className="custom-prev4">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z" />
                  </svg>

                </div>

                <div className="custom-next4">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504L13.1717 12.0007Z" />
                  </svg>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Drawn;