import React from 'react';
import HoverMenu from '../Content/HoverMenu';

const Footer = () => {
  return (
    <div className='flex flex-col mx-2 my-2'>
    <footer className="bg-black text-white text-sm">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-700">
        
        
        <div>
          <h3 className="font-bold mb-3 underline">My Account</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Sign in/Register</a></li>
            <li><a href="#" className="hover:underline">Order Status</a></li>
            <li><a href="#" className="hover:underline">Returns</a></li>
            <li><a href="#" className="hover:underline">Customer Service</a></li>
          </ul>
        </div>

        {/* Shop */}
        <div>
          <h3 className="font-bold mb-3 underline">Shop</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Women</a></li>
            <li><a href="#" className="hover:underline">Men</a></li>
            <li><a href="#" className="hover:underline">Little Kids Ages 1-5</a></li>
            <li><a href="#" className="hover:underline">Big Kids Ages 5+</a></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-bold mb-3 underline">Help</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">FAQs</a></li>
            <li><a href="#" className="hover:underline">Delivery Acceptance Policy</a></li>
            <li><a href="#" className="hover:underline">Return Policy</a></li>
            <li><a href="#" className="hover:underline">Refund Policy</a></li>
            <li><a href="#" className="hover:underline">Size Chart</a></li>
            <li><a href="#" className="hover:underline">Caring for your Crocs</a></li>
            <li><a href="#" className="hover:underline">Crocs Creative Contest</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-bold mb-3 underline">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">About CROCS</a></li>
            <li><a href="#" className="hover:underline">Compliance Information</a></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <p className="font-medium mb-2">For online order & delivery related queries</p>
          <p><span className="font-bold">Customer Service Email:</span> <a href="mailto:support-in@crocs.in" className="hover:underline">support-in@crocs.in</a></p>
          <p className="mt-2"><span className="font-bold">Toll-Free Customer Service Number:</span><br />000-800-919-1686 <span className="text-gray-400">(Use "000" while dialing)</span></p>
          <p className="mt-2"><span className="font-bold">Monday - Friday:</span> 9:00 AM - 7:00 PM IST</p>
          <p className="mt-4 text-sm text-gray-300">Get the latest scoop on new arrivals, sales, special offers and receive 15% off on your first order.<br />
            <a href="#" className="text-white font-bold underline">SIGN UP NOW</a>
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
        <p>© crocs.in, Inc. All rights reserved.</p>
        <a href="#" className="hover:underline">Privacy Policy</a>
      </div>
    </footer>
    
    </div>
  );
};

export default Footer;
