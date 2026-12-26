import React from "react";
import { Link } from "react-router-dom";

const AUDIENCE = [
  {
    icon: "bi-shop",
    title: "Kitchens with surplus",
    text: "Restaurants, bakeries, hotels, caterers and households. Anyone who finishes the day with food that is still good and no one to give it to.",
  },
  {
    icon: "bi-building",
    title: "Charities and beneficiaries",
    text: "Verified organisations, community kitchens and families who plan meals on a tight budget and can use what is listed nearby today.",
  },
  {
    icon: "bi-bicycle",
    title: "Volunteers",
    text: "People with a car, a scooter or an hour to spare between two points in the city. They are the last step, and the one that makes it real.",
  },
];

const PRINCIPLES = [
  {
    icon: "bi-patch-check",
    title: "Verified on both sides",
    text: "Kitchens and charities are checked before they can post or claim. A listing belongs to a real place with a real address.",
  },
  {
    icon: "bi-clipboard-check",
    title: "A record for every handoff",
    text: "Each batch shows who posted it, who claimed it, who carried it and when it arrived. Nothing depends on a phone call being remembered.",
  },
  {
    icon: "bi-sunrise",
    title: "Same day, no storage",
    text: "Awn holds no stock and owns no warehouse. Food moves from the kitchen that has it to the people who need it, while it is still good.",
  },
];

function AboutPage() {
  return (
    <div className="awn-page">
      <header className="awn-page-head">
        <div className="container">
          <span className="eyebrow">
            <i className="bi bi-flag" /> About Awn
          </span>
          <h1 className="mt-4">Good food should reach a plate, not a bin.</h1>
          <p className="mt-4 mb-0">
            Awn is a surplus food network for Cairo. It connects the kitchens
            that finish service with food left over to the charities and
            families who can use it that same day.
          </p>
        </div>
      </header>

      <section className="section-pad pt-0" id="why">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <figure className="awn-figure mb-0">
                <img
                  src="/photos/bread.jpg"
                  alt="Fresh loaves on the shelves of a bakery at the end of the day"
                  loading="lazy"
                />
              </figure>
            </div>
            <div className="col-lg-6">
              <span className="eyebrow">
                <i className="bi bi-chat-square-text" /> Why Awn exists
              </span>
              <h2 className="fw-bold mt-3 mb-3">
                The food is already there. The connection is what is missing.
              </h2>
              <div className="awn-prose">
                <p>
                  Every day in Cairo, kitchens throw away food that was fine to
                  eat. Service ends, a tray does not sell, a batch is close to
                  its date, and by closing time there is no one left to call. The
                  charity two streets away is planning tomorrow's meals around
                  whatever it can raise.
                </p>
                <p>
                  Both sides are doing their best with no line between them. Awn
                  is that line. A kitchen posts what is left, a charity claims
                  what it can use, and a volunteer moves it across town before it
                  spoils. The whole thing happens in an afternoon.
                </p>
                <p className="mb-0">
                  It is not a food bank and it does not store anything. It is a
                  handoff with a record, so the kitchen knows where its food went
                  and the charity knows what is coming.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0" id="who">
        <div className="container">
          <div className="awn-section-head">
            <h2 className="fw-bold mb-1">Who Awn is for</h2>
            <p className="text-muted mb-0">Three sides of the same handoff.</p>
          </div>
          <div className="row g-4">
            {AUDIENCE.map((item) => (
              <div className="col-12 col-md-4" key={item.title}>
                <div className="awn-sculpt-card h-100 p-4">
                  <i className={`bi ${item.icon} awn-role-icon`} aria-hidden="true" />
                  <h3 className="h5 fw-bold mt-3 mb-2">{item.title}</h3>
                  <p className="text-muted mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0" id="principles">
        <div className="container">
          <div className="awn-section-head">
            <h2 className="fw-bold mb-1">What we hold to</h2>
            <p className="text-muted mb-0">The three rules the app is built around.</p>
          </div>
          <div className="row g-4">
            {PRINCIPLES.map((item) => (
              <div className="col-12 col-md-4" key={item.title}>
                <div className="awn-sculpt-card h-100 p-4">
                  <i className={`bi ${item.icon} awn-role-icon`} aria-hidden="true" />
                  <h3 className="h5 fw-bold mt-3 mb-2">{item.title}</h3>
                  <p className="text-muted mb-0">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0" id="contact">
        <div className="container">
          <div className="awn-cta-strip">
            <div>
              <h2 className="h4 fw-bold mb-1">Questions, or a kitchen to add?</h2>
              <p className="text-muted mb-0">
                Write to <a href="mailto:mohamed.ibrahim3174@gmail.com">mohamed.ibrahim3174@gmail.com</a>{" "}
                or call <a href="tel:+201129404475">+20 112 940 4475</a>.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Link className="btn awn-btn-primary rounded-pill px-4" to="/register">
                Join Awn
              </Link>
              <Link className="btn awn-btn-outline rounded-pill px-4" to="/how-it-works">
                See how it works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
