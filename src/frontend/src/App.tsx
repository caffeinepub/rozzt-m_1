import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import AboutSection from "./components/AboutSection";
import CartSidebar from "./components/CartSidebar";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MarqueeStrip from "./components/MarqueeStrip";
import ProductGrid from "./components/ProductGrid";
import { useGetCartContents } from "./hooks/useQueries";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

function AppInner() {
  const [cartOpen, setCartOpen] = useState(false);
  const { data: cartItems = [] } = useGetCartContents();

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartCount={cartItems.length}
        onCartOpen={() => setCartOpen(true)}
      />
      <main>
        <Hero />
        <MarqueeStrip />
        <ProductGrid onCartUpdate={() => {}} />
        <AboutSection />
      </main>
      <Footer />
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <Toaster position="bottom-right" />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppInner />
    </QueryClientProvider>
  );
}
