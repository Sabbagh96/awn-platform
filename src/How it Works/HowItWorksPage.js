import React from "react";
import { Link } from "react-router-dom";
import { HeartHandshake, PackageCheck, Truck } from "lucide-react";

const FLOW = [
  {
    icon: HeartHandshake,
    title: "A kitchen posts surplus",
    text: "A restaurant, bakery, hotel or household lists what is left over: the food, how many portions, the pickup window and the address. The listing goes live straight away and shows how much is still unclaimed.",
  },
  {
    icon: PackageCheck,
    title: "A charity reserves it",
    text: "Verified charities and beneficiaries see what is listed nearby, claim the portions they can use and get a pickup code on the spot. The kitchen sees the claim the moment it happens, so nothing is promised twice.",
  },
  {
    icon: Truck,
    title: "A volunteer delivers",
    text: "A volunteer takes the pickup and the drop-off addresses, collects against the pickup code and marks the delivery done. Every step is stamped, so the kitchen can see where its food ended up.",
  },
];

const ROLES = [
  {
    icon: "bi-shop",
    name: "Kitchens with surplus",
    items: [
      "Create a kitchen account and get verified",
      "Post surplus with portions, window and address",
      "Accept the request that fits your closing time",
      "Hand the food over against the pickup code",
    ],
  },
  {
    icon: "bi-building",
    name: "Charities and beneficiaries",
    items: [
      "Register the organisation and get verified",
      "Browse what is listed near you today",
      "Request the portions you can actually use",
      "Collect it, or ask a volunteer to bring it",
    ],
  },
  {
    icon: "bi-bicycle",
    name: "Volunteers",
    items: [
      "Sign up and set the area you can cover",
      "Pick a delivery that fits your route",
      "Collect with the code and drop it off",
      "Mark it delivered and keep the history",
    ],
  },
];

function HowItWorksPage() {
  return (
    <div className="awn-page">
      <header className="awn-page-head">
        <div className="container">
          <span className="eyebrow">
            <i className="bi bi-signpost-split" /> How Awn works
          </span>
          <h1 className="mt-4">
            Three steps, one pickup code, no cold food.
          </h1>
          <p className="mt-4 mb-0">
            Awn is a handoff, not a warehouse. A kitchen lists what it has left,
            a charity claims what it can use, and a volunteer carries it across
            town the same day.
          </p>
        </div>
      </header>

      <section className="section-pad pt-0" id="flow">
        <div className="container">
          <div className="awn-section-head">
            <h2 className="fw-bold mb-1">The flow</h2>
            <p className="text-muted mb-0">What happens between closing time and dinner.</p>
          </div>

          <div className="row g-4">
            {FLOW.map((step, index) => {
              const Icon = step.icon;
              return (
                <div className="col-12 col-md-4" key={step.title}>
                  <div className="awn-sculpt-card h-100 p-4">
                    <div className="awn-step-badge">
                      <Icon size={20} />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="h5 fw-bold mt-3 mb-2">{step.title}</h3>
                    <p className="text-muted mb-0">{step.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0" id="roles">
        <div className="container">
          <div className="awn-section-head">
            <h2 className="fw-bold mb-1">Who does what</h2>
            <p className="text-muted mb-0">Three accounts, three different jobs.</p>
          </div>

          <div className="row g-4">
            {ROLES.map((role) => (
              <div className="col-12 col-md-4" key={role.name}>
                <div className="awn-sculpt-card h-100 p-4">
                  <h3 className="h5 fw-bold d-flex align-items-center gap-2 mb-3">
                    <i className={`bi ${role.icon} awn-role-icon`} aria-hidden="true" />
                    {role.name}
                  </h3>
                  <ul className="awn-role-list">
                    {role.items.map((item) => (
                      <li key={item}>
                        <i className="bi bi-check2" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0" id="record">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <figure className="awn-figure mb-0">
                <img
                  src="/photos/vegetables.jpg"
                  alt="Fresh vegetables being sorted at a market stall"
                  loading="lazy"
                />
              </figure>
            </div>
            <div className="col-lg-6">
              <span className="eyebrow">
                <i className="bi bi-clipboard-check" /> The record
              </span>
              <h2 className="fw-bold mt-3 mb-3">Nothing disappears quietly</h2>
              <div className="awn-prose">
                <p>
                  Every batch carries its own history. It is posted with a
                  portion count, claimed by a named charity, collected against a
                  pickup code and marked delivered by the volunteer who carried
                  it. What is left over stays visible until it is gone.
                </p>
                <p className="mb-0">
                  The kitchen keeps the record of what it gave and who took it.
                  The charity keeps the record of what it received. Nothing is
                  written down twice on paper and nothing depends on someone
                  remembering a phone call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container">
          <div className="awn-cta-strip">
            <div>
              <h2 className="h4 fw-bold mb-1">Ready to move the first batch?</h2>
              <p className="text-muted mb-0">
                Post surplus, claim a batch or take a delivery. It takes one
                account.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              <Link className="btn awn-btn-primary rounded-pill px-4" to="/register">
                Get started
              </Link>
              <Link className="btn awn-btn-outline rounded-pill px-4" to="/products">
                Browse meals
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HowItWorksPage;
