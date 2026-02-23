import React from 'react';
import { CheckCircle, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      {/* Top accent line */}
      <div className="h-1 w-full bg-linear-to-r from-cyan-700 via-red-600 to-cyan-700 dark:from-cyan-500 dark:via-blue-500 dark:to-cyan-500" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand / About */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              Cascade <span className="text-red-600 dark:text-blue-400">Analytics</span>
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-5">
              বাংলাদেশের SME উদ্যোক্তাদের জন্য ডেটা-চালিত বিজনেস কনসালটেশন। আমরা লস মেকিং বিজনেসকে প্রফিটেবল করি।
            </p>
            <ul className="space-y-1">
              {['৫+ বছরের ইন্ডাস্ট্রি অভিজ্ঞতা', '৫০+ কোটি টাকার পোর্টফোলিও ম্যানেজমেন্ট'].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm">
                  <CheckCircle className="w-4 h-4 text-red-600 dark:text-blue-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest mb-5 border-b border-gray-200 dark:border-gray-700 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Meet The Consultant', href: '#about' },
                { label: 'ফ্রি ব্লুপ্রিন্ট', href: '#blueprint' },
                { label: 'কনসালটেশন বুক করুন', href: '#form' },
                { label: 'সচরাচর জিজ্ঞাসিত প্রশ্ন', href: '#faq' },
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:text-cyan-700 dark:hover:text-cyan-400 text-sm transition-colors duration-200"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & CTA */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-widest mb-5 border-b border-gray-200 dark:border-gray-700 pb-2">
              যোগাযোগ করুন
            </h4>
            <ul className="space-y-3 mb-7">
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <Phone className="w-4 h-4 text-cyan-700 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>+8801956372627</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <Mail className="w-4 h-4 text-cyan-700 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>contact@cascadeanalytics.io</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                <MapPin className="w-4 h-4 text-cyan-700 dark:text-cyan-400 mt-0.5 flex-shrink-0" />
                <span>23, SEL HUQ SKYPARK, 2 Mirpur Rd, Dhaka 1209</span>
              </li>
            </ul>

            <a
              href="#form"
              className="inline-block w-full text-center bg-red-600 hover:bg-red-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all active:translate-y-0.5 text-sm"
            >
              ফ্রি কনসালটেশন বুক করুন
            </a>
            <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-2">প্রতি সপ্তাহে মাত্র ৫টি স্লট</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500 dark:text-gray-500">
            © {currentYear} Cascade Analytics. All rights reserved.
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-600">
            Built for Bangladesh's SME entrepreneurs
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;