'use client'

import Image from "next/image";
import "../../styles/sections/baninfo.css";

function BanInfo() {
  return (
    <section className="banInfo">
      <div className="container">

        {/* Top Info */}
        <div className="row">
          <div className="col-lg-4 col-md-4 col-4">
            <h6>
              Projects / Internships
              <br />
              every year
            </h6>
          </div>

          <div className="col-lg-4 col-md-4 col-4">
            <h6>
              Industry <br /> Mentors
            </h6>
          </div>

          <div className="col-lg-4 col-md-4 col-4">
            <h6>
              AI + Analytics Built
              <br />
              into Finance Learning
            </h6>
          </div>
        </div>

        {/* Heading */}
        <div className="heading">
          <h2>
            Internships, Projects, Mentors — Built Into
            <br />
            Your Degree from Day One
          </h2>
        </div>

        {/* Content */}
        <div className="row">

          {/* Left */}
          <div className="col-lg-4">
            <div className="mentor">

              <figure>
                <Image
                  loading="lazy"
                  src="/images/in1.webp"
                  className="img-fluid"
                  alt="In1"
                  width={60}
                  height={66}
                />
              </figure>

              <p>
                Mentorship from
                <br />
                working professionals
              </p>

              <figure>
                <Image
                  loading="lazy"
                  src="/images/mentor.webp"
                  className="img-fluid"
                  alt="Mentor"
                  width={415}
                  height={331}
                />
              </figure>

            </div>
          </div>

          {/* Right */}
          <div className="col-lg-8">
            <div className="row">

              <div className="col-lg-6 col-md-6 col-6">
                <div className="menti">

                  <figure>
                    <Image
                      loading="lazy"
                      src="/images/in2.webp"
                      className="img-fluid"
                      alt="In2"
                      width={82}
                      height={68}
                    />
                  </figure>

                  <p>
                    Industry-designed
                    <br />
                    curriculum
                  </p>

                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-6">
                <div className="menti">

                  <figure>
                    <Image
                      loading="lazy"
                      src="/images/in3.webp"
                      className="img-fluid"
                      alt="In3"
                      width={69}
                      height={70}
                    />
                  </figure>

                  <p>
                    CXOs & finance
                    <br />
                    professionals as faculty
                  </p>

                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-6">
                <div className="menti">

                  <figure>
                    <Image
                      loading="lazy"
                      src="/images/in4.webp"
                      className="img-fluid"
                      alt="In4"
                      width={54}
                      height={68}
                    />
                  </figure>

                  <p>
                    Internships and live
                    <br />
                    projects every year
                  </p>

                </div>
              </div>

              <div className="col-lg-6 col-md-6 col-6">
                <div className="menti">

                  <figure>
                    <Image
                      loading="lazy"
                      src="/images/in5.webp"
                      className="img-fluid"
                      alt="In5"
                      width={61}
                      height={61}
                    />
                  </figure>

                  <p>
                    Placement pathways
                    <br />
                    aligned to roles
                  </p>

                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default BanInfo;