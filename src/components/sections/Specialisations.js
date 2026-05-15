"use client";
import Image from "next/image";
import "../../styles/sections/specialisations.css";

export default function Specialisations() {
  return (
    <section className="hero-sec">
      <div className="container">
        <div className="hero-box">
          <div className="heading">
            <h2>
              SPECIALISATIONS FOR A GLOBAL
              <br />
              BUSINESS ENVIRONMENT
            </h2>
          </div>

          <div className="sun-img">
            <Image
              src="/images/girl.webp"
              className="img-fluid hero-img"
              alt="student"
              width={1704}
              height={1946}
              loading="lazy"
            />
          </div>

          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="info-box box1">
                Corporate Accounting
                <br />
                &amp; Financial Controls
              </div>

              <div className="info-box box3">
                Finance Analytics
                <br />
                Fintech &amp; Business
                <br />
                Intelligence
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="info-box box2">
                Banking &amp;
                <br />
                Financial Services
              </div>

              <div className="info-box box4">
                Capital /
                <br />
                Financial Markets
              </div>

              <div className="info-box box5 small">ACCA</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}