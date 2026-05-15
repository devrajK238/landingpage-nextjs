"use client";

import Image from "next/image";

import "../../styles/sections/hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="logo">
          <Image
            src="/images/logo.webp"
            alt="Hero"
            width={300}
            height={120}
            priority
          />
        </div>

        <div className="row">
          <div className="col-md-12">
            <div className="banCon">
              <h1>
                B.COM/ <br /> B.COM (HONS) <br />  at BMU
              </h1>

              <h2>Powered By</h2>

              <h3>CATALYST</h3>

              <h4>
                Industry-Integrated Programme
                <br />
                with Real Finance Experience.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
