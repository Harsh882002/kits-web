import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube,MessageCircle  } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#4B0082] font-[Poppins] text-sm text-white">
      {/* Top Section - Careers */}
      <div className="text-center py-10 border-b border-purple-400">
        <h2 className="text-2xl font-bold mb-3">Join Our Growing Team</h2>
        <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
          We love what we do and we do it with passion. 
          We value the experimentation of the message and smart incentives.
        </p>
        <button className="px-6 py-2 border border-white rounded-full hover:bg-white hover:text-purple-700 transition">
          Explore KITS Careers
        </button>
      </div>

      {/* Social Media */}
      <div className="py-10 text-center border-b border-purple-400">
        <h3 className="text-lg font-semibold mb-2 uppercase tracking-wide">Social</h3>
        <p className="mb-6 text-gray-200 text-xl font-medium">Follow us for the latest updates</p>

        <div className="flex justify-center space-x-12">
          <a href="#" className="flex flex-col items-center hover:text-yellow-400 transition">
            <Facebook size={40} />
            <span className="text-sm mt-1">Facebook</span>
          </a>
          <a href="#" className="flex flex-col items-center hover:text-yellow-400 transition">
            <Twitter size={40} />
            <span className="text-sm mt-1">Twitter</span>
          </a>
          <a href="#" className="flex flex-col items-center hover:text-yellow-400 transition">
                        <MessageCircle  size={40} />
            <span className="text-sm mt-1">WhatsApp</span>
          </a>
          <a href="#" className="flex flex-col items-center hover:text-yellow-400 transition">
            <Instagram size={40} />
            <span className="text-sm mt-1">Instagram</span>
          </a>
          <a href="#" className="flex flex-col items-center hover:text-yellow-400 transition">
            <Youtube size={40} />
            <span className="text-sm mt-1">YouTube</span>
          </a>
        </div>
      </div>

      {/* Bottom Section - Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10 text-gray-200">
        <div>
          <h2 className="font-semibold text-white mb-3">Industries</h2>
          <ul className="space-y-2">
            <li>Technology</li>
            <li>Manufacturing</li>
            <li>Healthcare</li>
            <li>Education</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white mb-3">Product & Services</h2>
          <ul className="space-y-2">
            <li>Software Solutions</li>
            <li>Consulting</li>
            <li>Cloud Services</li>
            <li>Training Programs</li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white mb-3">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-yellow-400 transition">Home</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">About Us</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-yellow-400 transition">FAQs</a></li>
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-white mb-3">About KITS</h2>
          <ul className="space-y-2">
            <li>Our Mission</li>
            <li>Our Team</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-[#2D0A49] text-center py-4 text-xs text-gray-300 border-t border-gray-700">
        © 2025 All rights reserved | <span className="font-medium text-white">Kitstech Learning</span>
      </div>
    </footer>
  );
}
