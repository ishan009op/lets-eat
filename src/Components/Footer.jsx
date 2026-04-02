import { UtensilsCrossed } from "lucide-react";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">

        {/* TOP SECTION */}
        <div className="grid lg:grid-cols-3 gap-12 mb-16">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-orange-500 p-2 rounded-xl">
                <UtensilsCrossed size={22} />
              </div>
              <span className="text-2xl font-black">
                Food<span className="text-orange-500">Hub</span>
              </span>
            </div>

            <p className="text-slate-400 max-w-sm">
              Delivering delicious meals crafted with passion.  
              Experience premium dining at your convenience.
            </p>

            {/* Socials */}
            <div className="flex gap-4 mt-6 text-slate-400">
              <FaInstagram className="hover:text-orange-500 cursor-pointer transition" />
              <FaTwitter className="hover:text-orange-500 cursor-pointer transition" />
              <FaFacebook className="hover:text-orange-500 cursor-pointer transition" />
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2">

            <div>
              <h4 className="font-bold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="hover:text-orange-500 cursor-pointer">Home</li>
                <li className="hover:text-orange-500 cursor-pointer">Menu</li>
                <li className="hover:text-orange-500 cursor-pointer">Offers</li>
                <li className="hover:text-orange-500 cursor-pointer">Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">Support</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li className="hover:text-orange-500 cursor-pointer">Help Center</li>
                <li className="hover:text-orange-500 cursor-pointer">Terms</li>
                <li className="hover:text-orange-500 cursor-pointer">Privacy Policy</li>
                <li className="hover:text-orange-500 cursor-pointer">Refund Policy</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">Contact</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>+91 98765 43210</li>
                <li>hello@foodhub.com</li>
                <li>India</li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-bold mb-4 text-white">
                Stay Updated
              </h4>

              <div className="flex bg-slate-800 rounded-xl overflow-hidden">
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-transparent px-4 py-3 text-sm outline-none w-full"
                />
                <button className="bg-orange-500 px-4 text-sm font-bold hover:bg-orange-600 transition">
                  Join
                </button>
              </div>

              <p className="text-xs text-slate-500 mt-2">
                No spam. Only offers & updates.
              </p>
            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">

          <p>© 2026 FoodHub. All rights reserved.</p>

          <div className="flex gap-6">
            <span className="hover:text-orange-500 cursor-pointer">Terms</span>
            <span className="hover:text-orange-500 cursor-pointer">Privacy</span>
          </div>

        </div>

      </div>
    </footer>
  );
}