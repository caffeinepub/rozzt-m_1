import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
}

export default function Header({ cartCount, onCartOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    "NEW ARRIVALS",
    "CLOTHING",
    "SUITS",
    "ACCESSORIES",
    "EDITORIAL",
    "STORES",
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[oklch(0.09_0_0)] border-b border-[oklch(0.20_0_0)]"
            : "bg-gradient-to-b from-[oklch(0_0_0/0.7)] to-transparent"
        }`}
        style={{ height: "68px" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between">
          <a
            href="/"
            className="rozz-heading text-foreground text-2xl tracking-[0.15em] hover:opacity-80 transition-opacity"
          >
            ROZZT\u00c9M
          </a>

          <nav
            className="hidden lg:flex items-center gap-8"
            data-ocid="nav.panel"
          >
            {navLinks.map((link) => (
              <button
                key={link}
                type="button"
                className="rozz-nav text-foreground/70 hover:text-foreground transition-colors duration-200"
                data-ocid="nav.link"
              >
                {link}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              className="hidden lg:flex items-center gap-1.5 rozz-nav text-foreground/70 hover:text-foreground transition-colors"
              data-ocid="nav.link"
            >
              <User size={16} strokeWidth={1.5} />
              <span className="text-[10px] tracking-widest">ACCOUNT</span>
            </button>
            <button
              type="button"
              className="text-foreground/70 hover:text-foreground transition-colors"
              aria-label="Search"
              data-ocid="nav.link"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="relative text-foreground/70 hover:text-foreground transition-colors"
              aria-label="Cart"
              onClick={onCartOpen}
              data-ocid="nav.open_modal_button"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-foreground text-background text-[9px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              className="lg:hidden text-foreground/70 hover:text-foreground transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
              data-ocid="nav.button"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-background flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35 }}
          >
            <div className="flex items-center justify-between px-6 h-[68px] border-b border-border">
              <span className="rozz-heading text-foreground text-2xl tracking-[0.15em]">
                ROZZT\u00c9M
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="text-foreground/70 hover:text-foreground"
                data-ocid="nav.close_button"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav className="flex flex-col px-6 py-12 gap-8">
              {navLinks.map((link) => (
                <button
                  key={link}
                  type="button"
                  className="rozz-heading text-foreground text-2xl tracking-wider hover:opacity-60 transition-opacity text-left"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                >
                  {link}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
