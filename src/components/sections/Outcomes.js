"use client";
import "../../styles/sections/outcomes.css";

export default function Outcomes() {
  return (
    <section className="outcomes">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <h2>
              Outcomes That Move
              <br />
              You Forward
            </h2>
          </div>

          <div className="col-lg-6">
            <p>
              At BMU, outcomes are shaped through sustained industry engagement,
              academic depth, and applied learning. Graduates transition into
              roles across finance, banking, analytics, and corporate
              functions—supported by the experience and context developed
              throughout the programme.
            </p>
          </div>

          <div className="col-lg-6 col-6">
            <div className="outCon">
              <h3>
                7.5<span>LPA</span>
              </h3>
              <h4>Highest Salary Offered</h4>
            </div>
          </div>

          <div className="col-lg-6 col-6">
            <div className="outCon">
              <h3>
                5.4<span>LPA</span>
              </h3>
              <h4>Top 25% Average CTC</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}