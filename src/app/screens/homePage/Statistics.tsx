import React from "react";
import { Container } from "@mui/material";

/** The free delivery promise (replaces the old restaurant numbers) */
export default function Statistics() {
  return (
    <section className={"delivery-note"}>
      <Container>
        <p className={"eyebrow"}>Free delivery</p>
        <h2 className={"statement"}>Always free. No minimum, no catch.</h2>
      </Container>
    </section>
  );
}
