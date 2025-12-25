import React from 'react'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div>
         <section className="hero">
      <div className="overlay"></div>

      
      <header className="navbar">
        <div className="logo">
          {/* <img src={logo} alt="Mavericks" /> */}
        </div>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Blog</a>
          <a href="#">Our Sponsors</a>
          <a href="#">Rep Basketball</a>
          <a href="#">House Leagues</a>
        </nav>

        <div className="nav-icons">
          <span>🔔</span>
          <span>👤</span>
        </div>
      </header>

     
      <div className="hero-content">
        <h1>
          BE BETTER THAN <br /> YESTERDAY!
        </h1>

        <p>
          Empowering young men and women to become the best versions of
          themselves <br />
          Basketball for all ages in Vaughan, Maple, Thornhill and Richmond Hill
        </p>

        <div className="buttons">
          <button className="btn primary">Sign Up Now →</button>
          <button className="btn outline">Contact Us</button>
        </div>
      </div>
    </section>
        
    </div>
  )
}

export default Navbar