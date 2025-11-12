import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white py-6 text-center border-t">
      <p className="text-gray-600 text-sm">
        © {new Date().getFullYear()} Balender Kumar | Built with ❤️ using React & Tailwind
      </p>
    </footer>
  );
};

export default Footer;
