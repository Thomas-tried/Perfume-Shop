import React from "react";
import { Container } from "@mui/material";

/**
 * EVENTS: edit the events here (date, title, place and a short line).
 * The [BRACKETS] are placeholders for you to fill in.
 */
const ATELIER_EVENTS = [
  {
    date: "[DATE]",
    title: "Scent-blending workshop",
    place: "Paris",
    desc: "Learn how a perfume is built, then blend a small bottle of your own.",
  },
  {
    date: "[DATE]",
    title: "New arrivals evening",
    place: "Paris",
    desc: "Be the first to smell what has just arrived on our shelves.",
  },
  {
    date: "[DATE]",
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
        </div>

        <div className={"atelier-list"}>
          {ATELIER_EVENTS.map((event) => (
            <div key={event.title} className={"atelier-row"}>
              <div className={"atelier-date"}>{event.date}</div>
              <div>
                <div className={"atelier-title"}>{event.title}</div>
                <div className={"atelier-place"}>{event.place}</div>
              </div>
              <div className={"atelier-desc"}>{event.desc}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
