import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#232f3e] text-gray-200 mt-16">
      <div className="container mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="text-white font-semibold mb-4">Get to Know Us</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline" href="#">
                About Us
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Careers
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Press Releases
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                DRIP Science
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Connect with Us</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline" href="#">
                Facebook
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Twitter
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Instagram
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Make Money with Us</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline" href="#">
                Sell on DRIP
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Affiliate Program
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Advertise Your Products
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Fulfilment by DRIP
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Let Us Help You</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline" href="#">
                COVID-19 and DRIP
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Your Account
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Returns Centre
              </a>
            </li>
            <li>
              <a className="hover:underline" href="#">
                Help
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-[#131921] py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} DRIP, Inc.
      </div>
    </footer>
  );
};

export default Footer;
