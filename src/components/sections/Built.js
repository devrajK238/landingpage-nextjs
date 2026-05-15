'use client'

import Image from "next/image";
import "../../styles/sections/built.css";

function Built() {
  return (
    <section className="built">
      <div className="container">

        <div className="heading">

          <div className="h2">
            <h2>catalyst</h2>

            <h2>
              Built Around
              <br />
              Real-World Finance
            </h2>
          </div>

          <p>
            BMU’s BCom is redefined through CATALYST as a finance-first
            programme built on real-world systems. Here, learning goes beyond
            subjects to integrated practice-accounting, finance, risk and
            compliance applied through live projects and practitioner-led
            sessions. With AI and analytics embedded, students work with real
            tools, data, and workflows. The result:{" "}
            <strong>
              job-ready graduates equipped for roles across finance,
              banking, and corporate functions from day one.
            </strong>
          </p>

        </div>

      </div>

      <figure>
        <Image
          loading="lazy"
          src="/images/cata.webp"
          className="img-fluid"
          alt="Cata"
          width={1919}
          height={1044}
        />
      </figure>

    </section>
  );
}

export default Built;