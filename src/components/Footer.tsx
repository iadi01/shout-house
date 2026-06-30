"use client";

import React, { useState } from "react";
import { Clock, MapPin, Phone, Mail, ArrowRight, Gift } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="w-full bg-zinc-50 border-t border-zinc-200/80 pt-16 pb-12 text-zinc-600 font-sans">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="THE SHOUT HOUSE logo"
                className="h-10 w-10 rounded-full border border-gold-500/20 object-cover"
              />
              <span className="font-serif text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-gold-600 via-gold-500 to-gold-700">
                THE SHOUT HOUSE
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed max-w-sm">
              Artisanal gastronomy combined with high-end luxury styling. Providing an unforgettable, bespoke culinary journey since 2012.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                { name: "instagram", url: "https://www.instagram.com/theshouthouse_/?hl=en" },
                { name: "facebook", url: "https://www.facebook.com/100644493005570?ref=PROFILE_EDIT_xav_ig_profile_page_web#" },
                { name: "twitter", url: "https://twitter.com" }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-gold-600 hover:border-gold-500 transition-all duration-300 bg-white"
                >
                  <span className="capitalize text-xs font-sans tracking-wide">{social.name[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg tracking-wider text-zinc-800 font-bold">Opening Hours</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gold-600" />
                <span>Monday - Sunday</span>
              </li>
              <li className="pl-6 text-xs text-zinc-400">11:30 AM - 23:00 PM</li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg tracking-wider text-zinc-800 font-bold">Location & Contact</h4>
            <ul className="space-y-3 text-sm text-zinc-500">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <span>4th and 5th floor, Urmila Tower 109, near State Bank of India, SNP Area, Ambagan, Sakchi, Jamshedpur, Jharkhand 831001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gold-600" />
                <a href="tel:07033384555" className="hover:text-gold-600 transition-colors">
                  07033384555
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gold-600" />
                <a href="mailto:concierge@theshouthouse.com" className="hover:text-gold-600 transition-colors">
                  concierge@theshouthouse.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg tracking-wider text-zinc-800 font-bold">Newsletter</h4>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Subscribe to receive exclusive invitations to tasting menus and chef tables.
            </p>
            {subscribed ? (
              <p className="text-sm text-gold-600">Thank you for subscribing to our mailing list!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex border border-zinc-200 focus-within:border-gold-500 bg-white">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm text-zinc-800 placeholder-zinc-400 outline-none"
                  required
                />
                <button type="submit" className="bg-gold-500 hover:bg-gold-600 text-white px-4 flex items-center justify-center transition-colors">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-zinc-200 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <p>© {new Date().getFullYear()} The Shout House. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-gold-600 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-gold-600 transition-colors">Terms of Service</a>
            <a href="#sitemap" className="hover:text-gold-600 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
