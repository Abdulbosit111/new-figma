import React from 'react'
import "./Section1.css"

const Section1 = () => {
  return (
    <div>
        {/* OUR PROGRAMS */}
      <section className="programs">
        <h2>Our Programs</h2>

        <div className="program-cards">
          <div className="program-card">
            {/* <img src={img1} alt="Summer Camp" /> */}
            <div className="card-body">
              <span className="age">Ages 4 - 13</span>
              <h3>2023 GTA Mavericks Summer Camps</h3>
              <p>
                GTA Mavericks Basketball Association is passionately dedicated
                to inspiring and empowering players and athletes, both male and
                female.
              </p>
              <button>More Info →</button>
            </div>
          </div>

          <div className="program-card">
            {/* <img src={img2} alt="Elite Camp" /> */}
            <div className="card-body">
              <span className="age">Ages 13 - 18</span>
              <h3>Mavericks Elite Summer Training Camp 2023</h3>
              <p>
                Seize the chance to unlock your full potential with the
                Mavericks Elite Basketball Academy.
              </p>
              <button>More Info →</button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY ARE WE HERE */}
      <section className="why">
        <span className="caption">CAPTION</span>
        <h2>Why are we here?</h2>

        <div className="why-content">
          <div className="why-left">
            <div className="why-item">
              <h4>GET SKILLED</h4>
              <p>
                With our high-level coaches and exceptional drills, we take
                skill development seriously.
              </p>
            </div>

            <div className="why-item">
              <h4>BE MENTALLY STRONG</h4>
              <p>
                Basketball requires more than athleticism. We build strong and
                healthy minds.
              </p>
            </div>

            <div className="why-item">
              <h4>STAY HEALTHY</h4>
              <p>
                We stress a healthy lifestyle on and off the court through
                training and guidance.
              </p>
            </div>

            <div className="why-item">
              <h4>STAY ORGANIZED</h4>
              <p>
                We teach time management and stress academics alongside
                basketball.
              </p>
            </div>

            <div className="why-item">
              <h4>BE A TEAM PLAYER</h4>
              <p>
                Teamwork and leadership are built through basketball and life
                lessons.
              </p>
            </div>

            <div className="why-item">
              <h4>GET COMPETITIVE</h4>
              <p>
                We create age-appropriate competition to help athletes grow.
              </p>
            </div>
          </div>

          <div className="why-right">
            {/* <img src={whyImg} alt="Basketball action" /> */}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Section1