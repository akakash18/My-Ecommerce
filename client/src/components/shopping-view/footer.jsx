import {
  CreditCard,
  Headphones,
  HousePlug,
  Mail,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";

const footerSections = [
  {
    title: "Shop",
    links: [
      { label: "Men", to: "/shop/listing" },
      { label: "Women", to: "/shop/listing" },
      { label: "Kids", to: "/shop/listing" },
      { label: "Footwear", to: "/shop/listing" },
      { label: "Accessories", to: "/shop/listing" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Orders", to: "/shop/orders" },
      { label: "Account", to: "/shop/account" },
      { label: "Delivery Support", to: "/shop/account" },
      { label: "Returns & Refunds", to: "/shop/account" },
      { label: "Track Purchase", to: "/shop/orders" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Terms of Use", to: "/shop/home" },
      { label: "Privacy Policy", to: "/shop/home" },
      { label: "Secure Shopping", to: "/shop/home" },
      { label: "Cancellation Policy", to: "/shop/home" },
    ],
  },
];

const footerHighlights = [
  { icon: Truck, label: "Fast delivery" },
  { icon: ShieldCheck, label: "Secure checkout" },
  { icon: CreditCard, label: "UPI payments" },
  { icon: Headphones, label: "Support available" },
];

function ShoppingFooter() {
  return (
    <footer className="mt-10 border-t bg-zinc-950 text-zinc-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_2fr] lg:px-8">
        <div className="space-y-5">
          <Link to="/shop/home" className="inline-flex items-center gap-2">
            <HousePlug className="h-6 w-6" />
            <span className="text-lg font-bold text-white">MyEcommerce</span>
          </Link>
          <p className="max-w-md text-sm leading-6 text-zinc-400">
            Everyday fashion, footwear, and accessories with simple browsing,
            secure UPI checkout, and order history when you sign in.
          </p>
          <div className="grid grid-cols-1 gap-3 text-sm text-zinc-300 sm:grid-cols-2">
            {footerHighlights.map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <item.icon className="h-4 w-4 text-zinc-100" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-100">
                {section.title}
              </h3>
              <ul className="space-y-3 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-sm text-zinc-400 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Serving India
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              support@myecommerce.in
            </span>
          </div>
          <p>© 2026 MyEcommerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default ShoppingFooter;
