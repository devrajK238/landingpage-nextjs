"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "../../styles/sections/story.css";

const storyData = [
  {
    image: "/images/aditi.webp",
    name: "Aditi Yadav",
    course: "SOM(UG)",
    description: `I’m Aditi Yadav, currently working at KPMG as an Audit Associate in the Financial Services Audit department. I handle Investment Funds, Investment Property, and Pension Fund audits for Ireland-based clients, contributing through strong financial accounting skills and proficiency in Excel and PowerPoint.

Before joining KPMG, I gained valuable leadership experience at BML Munjal University. As a Student Buddy, I mentored new students, and as Treasurer of the BMU Management Association, I managed finances and supported strategic activities.

I later served as a Student Ambassador, representing the university and organizing key events like Orientation. I’m passionate about continuous learning, completing certifications such as the Accounting Professional Certification.`,
  },

  {
    image: "/images/ishika-latest.webp",
    name: "Ishika Rastogi",
    course: "BBA",
    description: `I graduated from BML Munjal University, where I honed my leadership skills as President of the BML Management Association and Place-Com Ambassador.

These roles, alongside experiences in India and Singapore, helped me build a strong foundation for my current position as Director at Delmar International.

I’m proud to inspire others with my story of perseverance and success.`,
  },
];

export default function StorySection() {
  return (
    <section className="story">
      <div className="container">
        <div className="heading">
          <h2>
            Story from
            <br />
            Our Campus
          </h2>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <Swiper
              modules={[Pagination, Autoplay]}
              slidesPerView={1}
              loop={true}
              speed={1000}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              className="strSlider"
            >
              {storyData.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="str">
                    <div className="leftS">
                      <p>{item.description}</p>

                      <small>
                        {item.name}
                        <span>{item.course}</span>
                      </small>
                    </div>

                    <div className="leftR">
                      <figure>
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={500}
                          height={500}
                          className="img-fluid"
                          loading="lazy"
                        />
                      </figure>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
