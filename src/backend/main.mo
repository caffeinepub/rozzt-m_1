import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Nat "mo:core/Nat";

actor {
  type Item = {
    id : Nat;
    name : Text;
    price : Nat;
    category : Text;
    description : Text;
  };

  type CartEntry = {
    itemId : Nat;
    quantity : Nat;
  };

  module Item {
    public func compare(item1 : Item, item2 : Item) : Order.Order {
      Nat.compare(item1.id, item2.id);
    };
  };

  let products = Map.empty<Nat, Item>();
  let cart = Map.empty<Nat, Nat>(); // itemId -> quantity
  let newsletter = Map.empty<Text, ()>();
  var nextProductId = 1;

  public shared ({ caller }) func addProduct(name : Text, price : Nat, category : Text, description : Text) : async () {
    let item : Item = {
      id = nextProductId;
      name;
      price;
      category;
      description;
    };
    products.add(nextProductId, item);
    nextProductId += 1;
  };

  public query ({ caller }) func getProduct(id : Nat) : async Item {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?item) { item };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Item] {
    products.values().toArray().sort();
  };

  public shared ({ caller }) func addToCart(itemId : Nat, quantity : Nat) : async () {
    if (quantity <= 0) { Runtime.trap("Quantity must be greater than 0") };
    switch (products.get(itemId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?_) {
        let existingQuantity = switch (cart.get(itemId)) {
          case (null) { 0 };
          case (?qty) { qty };
        };
        cart.add(itemId, existingQuantity + quantity);
      };
    };
  };

  public shared ({ caller }) func removeFromCart(itemId : Nat) : async () {
    switch (cart.get(itemId)) {
      case (null) { Runtime.trap("Item not in cart") };
      case (?_) {
        cart.remove(itemId);
      };
    };
  };

  public query ({ caller }) func getCartContents() : async [CartEntry] {
    cart.entries().map(func((itemId, qty)) { { itemId; quantity = qty } }).toArray();
  };

  public shared ({ caller }) func signupForNewsletter(email : Text) : async () {
    if (email.size() == 0) { Runtime.trap("Please provide a valid email") };
    if (newsletter.containsKey(email)) {
      Runtime.trap("Email already signed up!");
    };
    newsletter.add(email, ());
  };

  public query ({ caller }) func getCartTotal() : async Nat {
    var total = 0;
    for ((itemId, quantity) in cart.entries()) {
      switch (products.get(itemId)) {
        case (?item) { total += item.price * quantity };
        case (null) {};
      };
    };
    total;
  };
};
