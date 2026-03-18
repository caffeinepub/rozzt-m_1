import { useState } from "react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";
import { toast } from "sonner";
import { useSubscribeNewsletter } from "../hooks/useQueries";

export default function Footer() {
  const [email, setEmail] = useState("");
  const subscribe = useSubscribeNewsletter();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await subscribe.mutateAsync(email.trim());
      toast.success("You're on the list.", {
        style: {
          background: "oklch(0.11 0 0)",
          border: "1px solid oklch(0.20 0 0)",
          color: "oklch(0.97 0 0)",
        },
      });
      setEmail("");
    } catch {
      toast.error("Failed to subscribe. Try again.");
    }
  };

  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  const footerLinks = {
    "CUSTOMER SERVICE": [
      "Contact Us",
      "Size Guide",
      "Shipping & Returns",
      "Care Instructions",
    ],
    COMPANY: ["About Rozzt\u00e9m", "Editorial", "Stockists", "Careers"],
    LEGAL: [
      "Privacy Policy",
      "Terms of Service",
      "Cookie Policy",
      "Accessibility",
    ],
  };

  return (
    <footer
      className="bg-[oklch(0.09_0_0)] border-t border-border pt-16 pb-8 px-6"
      data-ocid="footer.section"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <p className="rozz-heading text-foreground text-3xl tracking-[0.15em] mb-4">
              ROZZT\u00c9M
            </p>
            <p className="font-sans text-muted-foreground text-xs leading-relaxed max-w-xs mb-8">
              Premium luxury menswear. Crafted in Milan for the man who demands
              nothing less than absolute precision.
            </p>
            <p className="rozz-label text-foreground text-[10px] tracking-[0.25em] mb-3">
              PRIVATE ACCESS & NEW ARRIVALS
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-0 max-w-xs">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 bg-transparent border border-border px-4 py-3 font-sans text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors"
                data-ocid="footer.input"
              />
              <button
                type="submit"
                disabled={subscribe.isPending}
                className="rozz-btn-solid px-5 py-3 text-[10px] whitespace-nowrap disabled:opacity-50"
                data-ocid="footer.submit_button"
              >
                {subscribe.isPending ? "..." : "JOIN"}
              </button>
            </form>
            <div className="flex items-center gap-5 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/40 hover:text-foreground transition-colors"
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <SiInstagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/40 hover:text-foreground transition-colors"
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <SiFacebook size={16} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/40 hover:text-foreground transition-colors"
                aria-label="X / Twitter"
                data-ocid="footer.link"
              >
                <SiX size={16} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="rozz-label text-foreground text-[10px] tracking-[0.25em] mb-5">
                {category}
              </p>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="font-sans text-muted-foreground text-xs hover:text-foreground transition-colors text-left"
                      data-ocid="footer.link"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-muted-foreground text-xs tracking-wide">
            \u00a9 {year} ROZZT\u00c9M. All rights reserved.
          </p>
          <p className="font-sans text-muted-foreground text-xs">
            Built with \u2665 using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
