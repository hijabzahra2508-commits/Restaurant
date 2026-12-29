import { useState, type FormEvent } from 'react';
import { Check, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { NAV_ITEMS } from '../data/restaurantData';

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer id="contact" className="bg-[#172900] text-[#FAF9F4]">
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-20 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo Column */}
          <div className="md:col-span-3">
            <a
              href="#home"
              className="font-serif text-4xl font-medium tracking-tight text-[#FAF9F4]"
            >
              FoodZero
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF9F4]/65 max-w-[220px]">
              Seasonal kitchen and wholesome recipe journal rooted in fresh harvests.
            </p>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-medium text-[#FAF9F4]">Contact</h3>
            <div className="mt-5 space-y-2 text-sm text-[#FAF9F4]/75">
              <p className="tabular-nums">+1 86 852 346 000</p>
              <p>info@foodzero.com</p>
              <p className="pt-2 leading-relaxed">
                1959 Sepulveda Blvd.
                <br />
                Culver City, CA, 90230
              </p>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-xl font-medium text-[#FAF9F4]">Explore</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#FAF9F4]/75">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#FAF9F4] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-xl font-medium text-[#FAF9F4]">
              Never Miss a Recipe
            </h3>

            {subscribed ? (
              <div className="mt-5 flex items-center gap-3 border border-[#FAF9F4]/25 bg-[#213605] px-4 py-3.5 text-sm text-[#FAF9F4]">
                <Check className="h-4 w-4 shrink-0 text-[#EAF0E4]" aria-hidden="true" />
                <span>Thank you — seasonal menus are on their way.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-5">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Email Address"
                    className="h-12 flex-1 border border-[#FAF9F4]/45 bg-transparent px-4 text-sm text-[#FAF9F4] placeholder:text-[#FAF9F4]/55 focus:border-[#FAF9F4] focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="h-12 bg-[#5E6600] px-6 text-sm font-medium text-[#FAF9F4] hover:bg-[#707906] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2 text-xs text-[#F5C2B8]">
                    {error}
                  </p>
                )}
                <p className="mt-3 text-xs text-[#FAF9F4]/55">
                  Join our weekly table notes for new seasonal menus and home recipes.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Hairline dashed bottom bar */}
        <div className="mt-16 pt-8 border-t border-dashed border-[#FAF9F4]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#FAF9F4]/65">
            © 2026 FoodZero. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-[#FAF9F4]/75">
            <a
              href="#contact"
              aria-label="Instagram"
              className="hover:text-[#FAF9F4] transition-colors"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Twitter"
              className="hover:text-[#FAF9F4] transition-colors"
            >
              <Twitter className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="Facebook"
              className="hover:text-[#FAF9F4] transition-colors"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              aria-label="YouTube"
              className="hover:text-[#FAF9F4] transition-colors"
            >
              <Youtube className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
