import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container text-center">
        <p>&copy; {new Date().getFullYear()} Men’s Cologne Store. All rights reserved.</p>
        <p>Contact: support@menscologne.com | (555) 123-4567</p>
      </div>
    </footer>
  );
}
