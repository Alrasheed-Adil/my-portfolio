import React from "react";
import { profile } from "../data";

const Footer = () => (
  <footer className="text-white py-6 text-center text-sm" style={{ backgroundColor: "#7D7DFB" }}>
    <p>
      © {new Date().getFullYear()} {profile.name} · {profile.title} · {profile.location}
    </p>
  </footer>
);

export default Footer;
