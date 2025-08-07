import React from 'react';

function Footer() {
  return (
    <footer className="w-full py-6 bg-black text-white border-t border-black text-center text-sm font-medium mt-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-sm text-gray-400">
          {new Date().getFullYear()} Harshada Kahandal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
