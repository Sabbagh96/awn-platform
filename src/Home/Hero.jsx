import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <header className="hero" id="home">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="eyebrow">
              <i className="bi bi-stars" /> Surplus food, shared
            </span>
            <h1 className="hero-title mt-4">
              A small action becomes{" "}
              <span className="accent-underline">someone&rsquo;s</span> whole
              tomorrow.
            </h1>
            <p className="hero-lead mt-4">
              Awn connects kitchens that have food left over with the charities
              and families who need it, so good food reaches a plate instead of
              a bin.
            </p>

            <div className="hero-actions mt-4">
              <Link className="btn awn-btn-primary rounded-pill px-4" to="/donor">
                Donate surplus
              </Link>
              <Link className="btn awn-btn-outline rounded-pill px-4" to="/products">
                Find meals
              </Link>
            </div>

            <dl className="hero-stats mt-5">
              <div>
                <dt>42,180</dt>
                <dd>meals shared</dd>
              </div>
              <div>
                <dt>12,600+</dt>
                <dd>donors</dd>
              </div>
              <div>
                <dt>128,400+</dt>
                <dd>lives touched</dd>
              </div>
            </dl>
          </div>

          <div className="col-lg-6">
            <figure className="hero-media">
              <img
                src="/photos/hero.jpg"
                alt="Volunteers cooking a large pot of food in a community kitchen"
                loading="eager"
              />
            </figure>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
