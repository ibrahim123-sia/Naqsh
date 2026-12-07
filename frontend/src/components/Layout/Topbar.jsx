import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_DISPLAY, whatsappLink } from "../../config/site";

const Topbar = () => {
  return (
    <div className="bg-naqsh-noir text-naqsh-ivory">
      <div className="container mx-auto flex justify-between items-center px-4 py-2">
        <div className="hidden md:block text-xs uppercase tracking-widest text-naqsh-ivory/70">Demo store</div>

        <div className="text-xs text-center flex-grow uppercase tracking-widest text-naqsh-ivory/70">
          Free shipping on orders over Rs. 2,000 · PayFast & Cash on Delivery
        </div>

        <div className="text-xs hidden md:block">
          <a href={whatsappLink("Hi! I have a question about Naqsh (demo store).")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-naqsh-gold transition-colors duration-200">
            <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
