import { ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddToCart } from "../hooks/useQueries";

const STATIC_PRODUCTS = [
  {
    id: BigInt(1),
    name: "Black Tailored Suit",
    category: "Suits",
    price: BigInt(2800),
    image: "/assets/generated/product-suit-black.dim_600x800.jpg",
    description: "Impeccably cut two-piece suit in fine Italian wool.",
  },
  {
    id: BigInt(2),
    name: "Charcoal Overcoat",
    category: "Outerwear",
    price: BigInt(3200),
    image: "/assets/generated/product-overcoat.dim_600x800.jpg",
    description: "Structured charcoal overcoat in premium cashmere blend.",
  },
  {
    id: BigInt(3),
    name: "White Dress Shirt",
    category: "Shirts",
    price: BigInt(850),
    image: "/assets/generated/product-shirt-white.dim_600x800.jpg",
    description: "Crisp Egyptian cotton poplin with mother-of-pearl buttons.",
  },
  {
    id: BigInt(4),
    name: "Black Slim Trousers",
    category: "Trousers",
    price: BigInt(1100),
    image: "/assets/generated/product-trousers.dim_600x800.jpg",
    description: "Clean-cut slim trousers in virgin wool.",
  },
  {
    id: BigInt(5),
    name: "Black Oxford Shoes",
    category: "Footwear",
    price: BigInt(1650),
    image: "/assets/generated/product-shoes.dim_600x800.jpg",
    description:
      "Hand-lasted Goodyear-welted Oxford in full-grain calf leather.",
  },
  {
    id: BigInt(6),
    name: "Navy Double-Breasted Blazer",
    category: "Jackets",
    price: BigInt(2200),
    image: "/assets/generated/product-blazer-navy.dim_600x800.jpg",
    description: "Statement double-breasted blazer in woven navy wool.",
  },
  {
    id: BigInt(7),
    name: "Black Silk Turtleneck",
    category: "Knitwear",
    price: BigInt(980),
    image: "/assets/generated/product-turtleneck.dim_600x800.jpg",
    description: "Refined silk-cotton blend turtleneck in midnight black.",
  },
  {
    id: BigInt(8),
    name: "Cashmere Camel Coat",
    category: "Outerwear",
    price: BigInt(3200),
    image: "/assets/generated/product-camel-coat.dim_600x800.jpg",
    description: "Pure Scottish cashmere overcoat in warm camel.",
  },
];

interface ProductGridProps {
  onCartUpdate: () => void;
}

export default function ProductGrid({
  onCartUpdate: _onCartUpdate,
}: ProductGridProps) {
  const [hoveredId, setHoveredId] = useState<bigint | null>(null);
  const addToCart = useAddToCart();

  const handleAddToCart = async (product: (typeof STATIC_PRODUCTS)[0]) => {
    try {
      await addToCart.mutateAsync({ itemId: product.id, quantity: BigInt(1) });
      toast.success(`${product.name} added to cart`, {
        style: {
          background: "oklch(0.11 0 0)",
          border: "1px solid oklch(0.20 0 0)",
          color: "oklch(0.97 0 0)",
        },
      });
    } catch {
      toast.error("Failed to add item");
    }
  };

  return (
    <section
      id="collection"
      className="bg-background py-24 px-6"
      data-ocid="products.section"
    >
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="rozz-label text-muted-foreground mb-4 tracking-[0.35em]">
            SS 2025
          </p>
          <h2
            className="rozz-heading text-foreground"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              letterSpacing: "0.15em",
            }}
          >
            THE EDITORIAL EDIT
          </h2>
          <div className="w-12 h-px bg-foreground/30 mx-auto mt-6" />
        </motion.div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          data-ocid="products.list"
        >
          {STATIC_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id.toString()}
              className="product-card group cursor-pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 4) * 0.1, duration: 0.7 }}
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-ocid={`products.item.${index + 1}`}
            >
              <div className="relative overflow-hidden bg-secondary aspect-[3/4]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image w-full h-full object-cover transition-transform duration-700 ease-out"
                />
                <div
                  className={`product-overlay absolute inset-0 bg-[oklch(0_0_0/0.5)] transition-opacity duration-300 flex items-end justify-center pb-6 ${hoveredId === product.id ? "opacity-100" : "opacity-0"}`}
                >
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="rozz-btn-outline border-foreground text-foreground text-[10px] tracking-widest px-6 py-3"
                    data-ocid={`products.button.${index + 1}`}
                  >
                    <ShoppingBag
                      size={13}
                      strokeWidth={1.5}
                      className="inline-block mr-2"
                    />
                    ADD TO CART
                  </button>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="rozz-label text-[9px] tracking-[0.2em] text-foreground/60 bg-background/80 px-2 py-1">
                    {product.category.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="pt-4 pb-2">
                <p className="rozz-label text-foreground text-[11px] tracking-[0.15em] mb-1.5">
                  {product.name}
                </p>
                <p className="font-sans text-muted-foreground text-xs">
                  &euro;{product.price.toLocaleString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <button
            type="button"
            className="rozz-btn-outline"
            data-ocid="products.primary_button"
          >
            VIEW FULL COLLECTION
          </button>
        </motion.div>
      </div>
    </section>
  );
}
