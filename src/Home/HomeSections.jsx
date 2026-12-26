import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { HeartHandshake, PackageCheck, Truck } from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

const STEPS = [
  {
    icon: HeartHandshake,
    title: "A kitchen posts surplus",
    text: "A restaurant, bakery or household lists what is left over, with the number of meals and a pickup window.",
  },
  {
    icon: PackageCheck,
    title: "A charity reserves it",
    text: "Charities and beneficiaries claim the portions they need and get a pickup code on the spot.",
  },
  {
    icon: Truck,
    title: "A volunteer delivers",
    text: "A volunteer takes the pickup and the drop-off address and marks it done when the food has arrived.",
  },
];

function HomeSections() {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      if (!isSupabaseConfigured || !supabase) {
        if (alive) setLoading(false);
        return;
      }
      const { data } = await supabase
        .from("surplus_donations")
        .select("id, food_title, food_category, meals_count, remaining_meals, image_url, donor_name, pickup_address, status")
        .order("created_at", { ascending: false })
        .limit(3);
      if (!alive) return;
      setMeals(
        (data || []).filter((row) => {
          const left = Number(row.remaining_meals ?? row.meals_count ?? 0);
          return left > 0 && row.status !== "done" && row.status !== "fully_claimed";
        }),
      );
      setLoading(false);
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="awn-home-extra">
      <section className="section-pad pt-0" id="today">
        <div className="container">
          <div className="awn-section-head d-flex flex-wrap justify-content-between align-items-end gap-3">
            <div>
              <h2 className="fw-bold mb-1">Meals ready for pickup</h2>
              <p className="text-muted mb-0">
                Live from the kitchens using Awn right now.
              </p>
            </div>
            <Link className="btn awn-btn-outline rounded-pill px-4" to="/products">
              See all meals
            </Link>
          </div>

          <div className="row g-4">
            {loading && (
              <div className="col-12">
                <div className="awn-sculpt-card p-4 text-muted">Loading today's meals…</div>
              </div>
            )}
            {!loading && meals.length === 0 && (
              <div className="col-12">
                <div className="awn-sculpt-card p-4 text-muted">
                  No surplus is listed at the moment. <Link to="/donor">Post the first batch</Link>.
                </div>
              </div>
            )}
            {meals.map((meal) => (
              <div className="col-12 col-md-4" key={meal.id}>
                <article className="awn-sculpt-card h-100 d-flex flex-column overflow-hidden">
                  <img
                    src={meal.image_url || "/photos/vegetables.jpg"}
                    alt={meal.food_title}
                    className="awn-meal-photo"
                    loading="lazy"
                  />
                  <div className="p-4 d-flex flex-column flex-grow-1">
                    <span className="awn-chip">{meal.food_category || "Meal"}</span>
                    <h3 className="h5 fw-bold mt-3 mb-1">{meal.food_title}</h3>
                    <p className="text-muted small mb-2">
                      {meal.donor_name || "Awn donor"}
                      {meal.pickup_address ? ` · ${meal.pickup_address}` : ""}
                    </p>
                    <div className="mt-auto d-flex align-items-center justify-content-between">
                      <span className="fw-semibold">
                        {Number(meal.remaining_meals ?? meal.meals_count ?? 0)} left
                      </span>
                      <Link className="btn awn-btn-primary btn-sm rounded-pill px-3" to="/products">
                        Reserve
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0" id="how">
        <div className="container">
          <div className="awn-section-head">
            <h2 className="fw-bold mb-1">How Awn works</h2>
            <p className="text-muted mb-0">Three steps, no paperwork, no cold food.</p>
          </div>
          <div className="row g-4">
            {STEPS.map((step, index) => {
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
          <div className="text-center mt-4">
            <Link className="btn awn-btn-primary rounded-pill px-4 py-2" to="/how-it-works">
              Read the whole flow
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomeSections;
