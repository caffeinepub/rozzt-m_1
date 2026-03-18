import { ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import {
  useGetCartContents,
  useGetCartTotal,
  useRemoveFromCart,
} from "../hooks/useQueries";

const PRODUCT_MAP: Record<
  string,
  { name: string; image: string; price: number }
> = {
  "1": {
    name: "Black Tailored Suit",
    image: "/assets/generated/product-suit-black.dim_600x800.jpg",
    price: 2800,
  },
  "2": {
    name: "Charcoal Overcoat",
    image: "/assets/generated/product-overcoat.dim_600x800.jpg",
    price: 3200,
  },
  "3": {
    name: "White Dress Shirt",
    image: "/assets/generated/product-shirt-white.dim_600x800.jpg",
    price: 850,
  },
  "4": {
    name: "Black Slim Trousers",
    image: "/assets/generated/product-trousers.dim_600x800.jpg",
    price: 1100,
  },
  "5": {
    name: "Black Oxford Shoes",
    image: "/assets/generated/product-shoes.dim_600x800.jpg",
    price: 1650,
  },
  "6": {
    name: "Navy Double-Breasted Blazer",
    image: "/assets/generated/product-blazer-navy.dim_600x800.jpg",
    price: 2200,
  },
  "7": {
    name: "Black Silk Turtleneck",
    image: "/assets/generated/product-turtleneck.dim_600x800.jpg",
    price: 980,
  },
  "8": {
    name: "Cashmere Camel Coat",
    image: "/assets/generated/product-camel-coat.dim_600x800.jpg",
    price: 3200,
  },
};

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { data: cartItems = [] } = useGetCartContents();
  const { data: cartTotal = BigInt(0) } = useGetCartTotal();
  const removeFromCart = useRemoveFromCart();

  const handleRemove = async (itemId: bigint) => {
    try {
      await removeFromCart.mutateAsync(itemId);
      toast.success("Item removed", {
        style: {
          background: "oklch(0.11 0 0)",
          border: "1px solid oklch(0.20 0 0)",
          color: "oklch(0.97 0 0)",
        },
      });
    } catch {
      toast.error("Failed to remove item");
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-[oklch(0_0_0/0.6)] z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="fixed right-0 top-0 h-full w-full max-w-md bg-[oklch(0.11_0_0)] z-[60] flex flex-col border-l border-border"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.25, 0, 0, 1] }}
            data-ocid="cart.sheet"
          >
            <div className="flex items-center justify-between px-8 py-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag
                  size={18}
                  strokeWidth={1.5}
                  className="text-foreground"
                />
                <span className="rozz-nav text-foreground tracking-[0.2em]">
                  YOUR BAG
                </span>
                <span className="rozz-label text-muted-foreground text-[10px]">
                  ({cartItems.length})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-foreground/60 hover:text-foreground transition-colors"
                data-ocid="cart.close_button"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6">
              {cartItems.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full text-center"
                  data-ocid="cart.empty_state"
                >
                  <ShoppingBag
                    size={40}
                    strokeWidth={1}
                    className="text-foreground/20 mb-4"
                  />
                  <p className="rozz-label text-muted-foreground tracking-[0.2em] text-xs">
                    YOUR BAG IS EMPTY
                  </p>
                  <p className="font-sans text-muted-foreground text-xs mt-2">
                    Add items to begin your order
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cartItems.map((item, index) => {
                    const product = PRODUCT_MAP[item.itemId.toString()];
                    if (!product) return null;
                    return (
                      <div
                        key={item.itemId.toString()}
                        className="flex gap-4 items-start"
                        data-ocid={`cart.item.${index + 1}`}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-20 h-24 object-cover flex-shrink-0 bg-secondary"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="rozz-label text-foreground text-[11px] tracking-[0.12em] mb-1">
                            {product.name}
                          </p>
                          <p className="font-sans text-muted-foreground text-xs mb-1">
                            Qty: {item.quantity.toString()}
                          </p>
                          <p className="font-sans text-foreground text-sm">
                            &euro;
                            {(
                              product.price * Number(item.quantity)
                            ).toLocaleString()}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemove(item.itemId)}
                          className="text-foreground/30 hover:text-foreground transition-colors mt-1 flex-shrink-0"
                          data-ocid={`cart.delete_button.${index + 1}`}
                        >
                          <Trash2 size={15} strokeWidth={1.5} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="px-8 py-6 border-t border-border">
                <div className="flex justify-between items-center mb-6">
                  <span className="rozz-label text-muted-foreground tracking-[0.2em] text-xs">
                    SUBTOTAL
                  </span>
                  <span className="font-display text-foreground text-lg">
                    &euro;{Number(cartTotal).toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  className="rozz-btn-solid w-full text-center"
                  data-ocid="cart.submit_button"
                >
                  PROCEED TO CHECKOUT
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full mt-3 rozz-label text-muted-foreground text-[10px] tracking-[0.2em] hover:text-foreground transition-colors text-center py-2"
                  data-ocid="cart.cancel_button"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
