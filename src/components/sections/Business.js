'use client'

import { useEffect } from "react";
import Image from "next/image";

import "../../styles/sections/business.css";

const facultyData = [
  {
    image: "/images/chirag.webp",
    name: "Chirag Malik",
    university: "Dr. APJ Abdul Kalam Technical University, Lucknow",
  },
  {
    image: "/images/jaskiran.webp",
    name: "Jaskiran Arora – Dean",
    university: "School of Management (SOM)",
  },
  {
    empty: true,
  },
  {
    image: "/images/reena.webp",
    name: "Reena Kumari",
    university: "IIM, Ranchi",
  },
  {
    image: "/images/prashant.webp",
    name: "Prashant Verma",
    university: "Mewar University, Rajasthan",
  },
  {
    image: "/images/rik.webp",
    name: "Rik Paul",
    university: "IBS Hyderabad IFHE University",
  },
  {
    empty: true,
  },
  {
    image: "/images/ujwal.webp",
    name: "Ujwal Shankar",
    university: "XLRI, Jamshedpur",
  },
  {
    image: "/images/dif.webp",
    name: "Anirudh Agrawal",
    university: "Copenhagen Business School, Denmark",
  },
];

function Business() {

  useEffect(() => {

    const items = document.querySelectorAll(
      ".businSlider .item:not(.emety)"
    );

    const title = document.querySelector(".buslCon h3");
    const desc = document.querySelector(".buslCon p");

    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    let history = [];
    let currentIndex = -1;

    // Update top content
    function updateContent(item) {

      const nameEl = item.querySelector("h3");
      const textEl = item.querySelector("p");

      const name = nameEl ? nameEl.innerText : "";
      const text = textEl ? textEl.innerText : "";

      title.innerText = name;
      desc.innerText = text;
    }

    // Set active item
    function setActive(index, pushHistory = true) {

      items.forEach((i) => i.classList.remove("active"));

      const item = items[index];

      item.classList.add("active");

      if (pushHistory) {
        history.push(index);
      }

      currentIndex = index;

      updateContent(item);
    }

    // Click on item
    items.forEach((item, index) => {

      item.addEventListener("click", function () {
        setActive(index);
      });

    });

    // NEXT
    nextBtn.addEventListener("click", function () {

      let randomIndex;

      do {
        randomIndex = Math.floor(Math.random() * items.length);
      } while (randomIndex === currentIndex);

      setActive(randomIndex);

    });

    // PREV
    prevBtn.addEventListener("click", function () {

      if (history.length > 1) {

        history.pop();

        const prevIndex = history[history.length - 1];

        setActive(prevIndex, false);

      }

    });

    // Default Active
    const defaultIndex = [...items].findIndex((i) =>
      i.classList.contains("active")
    );

    setActive(defaultIndex !== -1 ? defaultIndex : 0);

  }, []);

  return (
    <section className="business">

      <div className="container">

        <div className="row">

          <div className="col-lg-4">

            <div className="heading">

              <h2>
                Learn Business
                <br />
                from Those
                <br />
                Who’ve Lived It
                <br />
                Globally
              </h2>

              <p>
                BMU brings together internationally trained faculty and
                industry experts to guide your journey with insight that goes
                beyond the classroom.
              </p>

            </div>

            <div className="buslCon">

              <h3>Jaskiran Arora – Dean</h3>

              <p>School of Management (SOM)</p>

              <div className="buArrow">

                <div className="prev">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M10.8284 12.0007L15.7782 16.9504L14.364 18.3646L8 12.0007L14.364 5.63672L15.7782 7.05093L10.8284 12.0007Z" />
                  </svg>

                </div>

                <div className="next">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M13.1717 12.0007L8.22192 7.05093L9.63614 5.63672L16.0001 12.0007L9.63614 18.3646L8.22192 16.9504Z" />
                  </svg>

                </div>

              </div>

            </div>

          </div>

          <div className="col-lg-8">

            <div className="businSlider">

              {facultyData.map((item, index) =>

                item.empty ? (

                  <div className="item emety" key={index}></div>

                ) : (

                  <div
                    className={`item ${item.active ? "active" : ""}`}
                    key={index}
                  >

                    <figure>

                      <Image
                        src={item.image}
                        alt={item.name}
                        className="img-fluid"
                        width={500}
                        height={500}
                      />

                    </figure>

                    <h3>{item.name}</h3>

                    <p>{item.university}</p>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Business;