import React from 'react'
import "./Section2.css"
import img1 from '../../assets/bas.png'
import img2 from '../../assets/bol.png'

const Section2 = () => {
  return (
  <>
  <div className="section1">
    <div className="bolak">
      <h2>Zoomerr</h2>
      <p>Malesuada facilisi libero, nam eu. Quis pellentesque tortor a elementum ut blandit sed pellentesque arcu. Malesuada in faucibus risus velit diam. Non, massa ut a arcu, fermentum, vel interdum.</p>
      <h2>Author Name</h2>
      <p>Role</p>
    </div>
      <div className="bolak">
      <h2>Zoomerr</h2>
      <p>Malesuada facilisi libero, nam eu. Quis pellentesque tortor a elementum ut blandit sed pellentesque arcu. Malesuada in faucibus risus velit diam. Non, massa ut a arcu, fermentum, vel interdum.</p>
      <h2>Author Name</h2>
      <p>Role</p>
    </div>
  </div>
  
  <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <span className="caption">CAPTION</span>
          <h1>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Bibendum amet at molestie mattis.
          </h1>
          <p>
            Rhoncus morbi et augue nec, in id ullamcorper at sit.
            Condimentum sit nunc in eros scelerisque sed.
          </p>

          <div className="hero-buttons">
            <button className="btn primary">Primary Action</button>
            <button className="btn secondary">Secondary Action</button>
          </div>
        </div>

        <div className="hero-image">
          <img src={img1} alt="Basketball player" />
        </div>
      </div>
    </section>
  
    <section className="hero1">
      
      <div className="hero-container">
        <div className="hero-image1">
          <img src={img2} alt="Basketball player" />
        </div>
        <div className="hero-text1">
          <span className="caption">CAPTION</span>
          <h1>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Bibendum amet at molestie mattis.
          </h1>
          <p>
            Rhoncus morbi et augue nec, in id ullamcorper at sit.
            Condimentum sit nunc in eros scelerisque sed.
          </p>

          <div className="hero-buttons">
            <button className="btn primary">Primary Action</button>
            <button className="btn secondary">Secondary Action</button>
          </div>
        </div>

        
      </div>
    </section>
  
  
  
  </>
  )
}

export default Section2