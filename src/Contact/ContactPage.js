import React, { useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";

const EMPTY = { full_name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values) {
  const errors = {};
  if (values.full_name.trim().length < 2) {
    errors.full_name = "Please give us a name we can reply to.";
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = "That email does not look right.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Tell us a little more, at least a sentence.";
  }
  return errors;
}

function ContactPage() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorText, setErrorText] = useState("");

  const update = (field) => (event) => {
    const next = { ...values, [field]: event.target.value };
    setValues(next);
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }
    if (!isSupabaseConfigured || !supabase) {
      setStatus("error");
      setErrorText("The form is not connected right now. Please email us instead.");
      return;
    }

    setStatus("sending");
    setErrorText("");

    const { error } = await supabase.from("contact_messages").insert({
      full_name: values.full_name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim() || null,
      message: values.message.trim(),
    });

    if (error) {
      setStatus("error");
      setErrorText(
        error.message || "Something went wrong on our side. Please try again.",
      );
      return;
    }

    setStatus("sent");
    setValues(EMPTY);
  }

  return (
    <div className="awn-page">
      <header className="awn-page-head">
        <div className="container">
          <span className="eyebrow">
            <i className="bi bi-envelope" /> Contact
          </span>
          <h1 className="mt-4">Tell us what you need, or what you have.</h1>
          <p className="mt-4 mb-0">
            A kitchen with food left over, a charity that can take it, a
            delivery that went wrong: write it here and a person reads it.
          </p>
        </div>
      </header>

      <section className="section-pad pt-0" id="contact">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <div className="awn-sculpt-card p-4 p-md-5">
                {status === "sent" ? (
                  <div className="awn-confirm" role="status" aria-live="polite">
                    <span className="awn-confirm-mark">
                      <i className="bi bi-check2" aria-hidden="true" />
                    </span>
                    <h2 className="h4 fw-bold mt-3 mb-2">Message sent</h2>
                    <p className="text-muted mb-3">
                      It is in our inbox. We read every message on the working
                      day it arrives and reply to the email you gave us, usually
                      within one working day. If your batch has to move today,
                      call the number instead.
                    </p>
                    <button
                      type="button"
                      className="btn awn-btn-outline rounded-pill px-4"
                      onClick={() => setStatus("idle")}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold" htmlFor="cf-name">
                          Full name
                        </label>
                        <input
                          type="text"
                          id="cf-name"
                          className={`form-control awn-input${errors.full_name ? " is-invalid" : ""}`}
                          value={values.full_name}
                          onChange={update("full_name")}
                          autoComplete="name"
                          aria-invalid={Boolean(errors.full_name)}
                        />
                        {errors.full_name && (
                          <div className="awn-field-error">{errors.full_name}</div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label small fw-semibold" htmlFor="cf-email">
                          Email
                        </label>
                        <input
                          type="email"
                          id="cf-email"
                          className={`form-control awn-input${errors.email ? " is-invalid" : ""}`}
                          value={values.email}
                          onChange={update("email")}
                          autoComplete="email"
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && (
                          <div className="awn-field-error">{errors.email}</div>
                        )}
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold" htmlFor="cf-subject">
                          Subject <span className="text-muted fw-normal">(optional)</span>
                        </label>
                        <input
                          type="text"
                          id="cf-subject"
                          className="form-control awn-input"
                          value={values.subject}
                          onChange={update("subject")}
                          placeholder="Surplus pickup tonight, account question, something else"
                        />
                      </div>

                      <div className="col-12">
                        <label className="form-label small fw-semibold" htmlFor="cf-message">
                          Message
                        </label>
                        <textarea
                          id="cf-message"
                          rows={5}
                          className={`form-control awn-input${errors.message ? " is-invalid" : ""}`}
                          value={values.message}
                          onChange={update("message")}
                          aria-invalid={Boolean(errors.message)}
                          placeholder="What do you have, or what do you need? Include the area and a time if it is about a pickup."
                        />
                        {errors.message && (
                          <div className="awn-field-error">{errors.message}</div>
                        )}
                      </div>

                      {status === "error" && (
                        <div className="col-12">
                          <div className="awn-form-error" role="alert">
                            <strong>We could not send that.</strong>{" "}
                            {errorText} You can also email{" "}
                            <a href="mailto:mohamed.ibrahim3174@gmail.com">
                              mohamed.ibrahim3174@gmail.com
                            </a>{" "}
                            directly.
                          </div>
                        </div>
                      )}

                      <div className="col-12 d-flex flex-wrap align-items-center gap-3">
                        <button
                          type="submit"
                          className="btn awn-btn-primary rounded-pill px-4"
                          disabled={status === "sending"}
                        >
                          {status === "sending" ? "Sending…" : "Send message"}
                        </button>
                        <span className="text-muted small">
                          We only use your email to reply.
                        </span>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="awn-sculpt-card p-4 p-md-5 h-100">
                <h2 className="h5 fw-bold mb-3">What happens next</h2>
                <ul className="awn-role-list">
                  <li>
                    <i className="bi bi-1-circle" aria-hidden="true" />
                    <span>Your message lands in the Awn inbox with the rest of the day's.</span>
                  </li>
                  <li>
                    <i className="bi bi-2-circle" aria-hidden="true" />
                    <span>
                      A person reads it the same working day and replies to the
                      email you gave us, usually within one working day.
                    </span>
                  </li>
                  <li>
                    <i className="bi bi-3-circle" aria-hidden="true" />
                    <span>
                      If it is about a batch that has to move today, call instead
                      of writing.
                    </span>
                  </li>
                </ul>

                <hr className="awn-rule my-4" />

                <h2 className="h5 fw-bold mb-3">Reach us directly</h2>
                <div className="awn-contact-line">
                  <i className="bi bi-envelope" aria-hidden="true" />
                  <a href="mailto:mohamed.ibrahim3174@gmail.com">
                    mohamed.ibrahim3174@gmail.com
                  </a>
                </div>
                <div className="awn-contact-line">
                  <i className="bi bi-telephone" aria-hidden="true" />
                  <a href="tel:+201129404475">+20 112 940 4475</a>
                </div>
                <div className="awn-contact-line">
                  <i className="bi bi-geo-alt" aria-hidden="true" />
                  <span>Cairo, Egypt</span>
                </div>
                <div className="awn-contact-line">
                  <i className="bi bi-clock" aria-hidden="true" />
                  <span>Sunday to Thursday, 9am to 6pm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
