'use client'

import Image from "next/image";

import "../../styles/sections/learn.css";

function Learn() {
  return (
    <section className="learn">

      <div className="container">

        <div className="row">

          <div className="col-lg-4">

            <div className="heading">

              <h2>
                Learn How
                <br />
                Finance
                <br />
                Actually
                <br />
                Works Today
              </h2>

            </div>

          </div>

          <div className="col-lg-8">

            <div className="lrnSlider">

              <div className="lrn-wrapper">

                {/* Slide 1 */}
                <div className="lrn-slide">

                  <div className="lrnCon">

                    <div className="item itm">

                      <figure>

                        <Image
                          loading="lazy"
                          src="/images/leAgain1.webp"
                          className="img-fluid"
                          alt="LeAgain1"
                          width={88}
                          height={82}
                        />

                      </figure>

                      <h3>
                        Excel &amp; Financial
                        <br />
                        Modelling
                      </h3>

                    </div>

                    <div className="item itm">

                      <figure>

                        <Image
                          loading="lazy"
                          src="/images/leAgain2.webp"
                          className="img-fluid"
                          alt="LeAgain2"
                          width={134}
                          height={40}
                        />

                      </figure>

                      <h3>
                        AI for financial
                        <br />
                        analysis
                      </h3>

                    </div>

                  </div>

                </div>

                {/* Slide 2 */}
                <div className="lrn-slide">

                  <div className="lrnCon">

                    <div className="item">

                      <figure className="text-center">

                        <Image
                          loading="lazy"
                          src="/images/le2.webp"
                          className="img-fluid"
                          alt="Le2"
                          width={223}
                          height={47}
                        />

                      </figure>

                    </div>

                    <div className="item">

                      <figure className="text-center">

                        <Image
                          loading="lazy"
                          src="/images/le5.webp"
                          className="img-fluid"
                          alt="Le5"
                          width={226}
                          height={30}
                        />

                      </figure>

                    </div>

                  </div>

                </div>

                {/* Slide 3 */}
                <div className="lrn-slide">

                  <div className="lrnCon">

                    <div className="item">

                      <h3>
                        Power BI /
                        <br />
                        Dashboards
                      </h3>

                    </div>

                    <div className="item">

                      <h3>
                        ERP &amp; finance
                        <br />
                        workflows
                      </h3>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Learn;