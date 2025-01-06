import React from "react";

const Footer = () => {
  return (
    <footer className=" text-white py-4 text-center" style={{ backgroundColor: "#7D7DFB" }}>
      <p>© {new Date().getFullYear()} Alrasheed Adil. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
