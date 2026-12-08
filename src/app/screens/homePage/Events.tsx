import React from "react";
import { Container } from "@mui/material";
import { NavLink } from "react-router-dom";

const EVENTS = [
  {
    day: "DD",
    month: "Month",
    title: "Scent-blending workshop",
    place: "Paris",
    desc: "Learn how a perfume is built, then blend a small bottle of your own.",
  },
  {
    day: "DD",
    month: "Month",
    title: "New arrivals evening",
    place: "Paris",
    desc: "Be the first to smell what has just arrived on our shelves.",
  },
  {
    day: "DD",
    month: "Month",
    title: "Private tasting",
    place: "Paris",
    desc: "A quiet hour with a few fragrances, chosen together with you.",
  },
];

export default function Events() {
  return (
    <section className={"section events-frame"}>
      <Container>
        <div className={"section-head"}>
          <h2 className={"section-title"}>Events</h2>
          <span className={"section-note"}>Join us in Paris</span>
        </div>

        <div className={"events-list"}>
          {EVENTS.map((event, index) => (
            <div key={event.title} className={"event-row"}>
              <span className={"event-index"}>0{index + 1}</span>
              <div className={"event-date"}>
                <span className={"event-day"}>{event.day}</span>
                <span className={"event-month"}>{event.month}</span>
              </div>
              <div className={"event-main"}>
                <h3 className={"event-title"}>{event.title}</h3>
                <div className={"event-place"}>{event.place}</div>
                <p className={"event-desc"}>{event.desc}</p>
              </div>
              <NavLink to="/help" className={"event-cta"}>
                Reserve <span>→</span>
              </NavLink>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
