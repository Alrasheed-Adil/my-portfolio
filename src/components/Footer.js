import React from "react";
import { profile } from "../data";
import { Container } from "./Layout";

const Footer = () => (
  <footer className="border-t border-rule py-8 text-sm text-muted">
    <Container>
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
    </Container>
  </footer>
);

export default Footer;
