'use client'

import Image from "next/image";
import React from "react";
import "../../styles/sections/intrnship.css";

function Intrenship() {
  return (
    <section className="internship">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="heading">
              <h2>
                Internships
                <br />
                Across
                <br />
                All
              </h2>

              <h2>
                3 <span>years</span>
              </h2>
            </div>
          </div>

          <div className="col-lg-6">
            <p>
              The programme integrates internships as a core component of
              learning—offering up to three internships (two mandatory and one
              optional):
            </p>
          </div>

          <div className="col-lg-12">
            <div className="social">
              <div className="soci">
                <div className="item">
                  <h4>year 1</h4>
                  <h5>
                    Social
                    <br />
                    Entrepreneurship
                    <br />
                    Internship
                  </h5>
                </div>

                <div className="item">
                  <h4>year 2</h4>
                  <h5>
                    Industry
                    <br />
                    Internship
                  </h5>
                </div>

                <div className="item">
                  <h4>year 3</h4>
                  <h5>
                    Industry
                    <br />
                    Internship
                  </h5>
                </div>
              </div>
            </div>
          </div>

          <figure>
            <Image
              loading="lazy"
              height={933}
              width={1920}
              src="/images/table.png"
              className="img-fluid"
              alt="Table"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default Intrenship;
