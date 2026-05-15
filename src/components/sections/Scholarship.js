"use client";
import Image from "next/image";
// import sch from "images/sch.webp";
import "../../styles/sections/scholarship.css";

export default function Scholarship() {
  return (
    <section className="academics">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="heading">
              <h2>
                Scholarship: So
                <br />
                Your Academics Remain
                <br />
                Uninterrupted
              </h2>
            </div>
          </div>

          <div className="col-lg-6">
            <h3>
              100% Scholarship <span>first come, first served.</span>
            </h3>

            <h3>
              40% of students currently{" "}
              <span>enrolled on scholarships</span>
            </h3>
          </div>
        </div>

        <figure>
          <Image
            src="/images/sch.webp"
            className="img-fluid"
            alt="Scholarship"
            width={585}
            height={519}
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}