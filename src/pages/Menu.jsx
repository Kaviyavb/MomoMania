// import { useState } from "react";
// import { useCart } from "../context/CartContext.jsx"; // Import the cart context
// import "./Menu.css";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const menuItems = [
//   // Signature Steam Momos
//   { id: 1, name: "Himalayan Veg Momo", price: 120, category: "Signature Steam Momos", img: "/images/steam-veg.jpg" },
//   { id: 2, name: "Spicy Chicken Momo", price: 140, category: "Signature Steam Momos", img: "/images/steam-chicken.jpg" },
//   { id: 3, name: "Paneer & Corn Delight Momo", price: 150, category: "Signature Steam Momos", img: "/images/steam-paneer.jpg" },

//   // Crispy Fried Momos
//   { id: 4, name: "Golden Crunch Veg Momo", price: 130, category: "Crispy Fried Momos", img: "/images/fried-veg.jpg" },
//   { id: 5, name: "Crispy Chicken & Cheese Momo", price: 160, category: "Crispy Fried Momos", img: "/images/fried-chicken.jpg" },
//   { id: 6, name: "Peri-Peri Fried Paneer Momo", price: 155, category: "Crispy Fried Momos", img: "/images/fried-paneer.jpg" },

//   // Pan-Fried Tandoori Momos
//   { id: 7, name: "Smoky BBQ Chicken Momo", price: 170, category: "Pan-Fried Tandoori Momos", img: "/images/pan-bbq.jpg" },
//   { id: 8, name: "Paneer Tikka Pan-Fried Momo", price: 160, category: "Pan-Fried Tandoori Momos", img: "/images/pan-paneer.jpg" },
//   { id: 9, name: "Garlic Butter Veg Momo", price: 140, category: "Pan-Fried Tandoori Momos", img: "/images/pan-garlic.jpg" },

//   // Cheesy Special Momos
//   { id: 10, name: "Molten Cheese Chicken Momo", price: 180, category: "Cheesy Special Momos", img: "/images/cheese-chicken.jpg" },
//   { id: 11, name: "Triple Cheese Veg Momo", price: 170, category: "Cheesy Special Momos", img: "/images/cheese-veg.jpg" },
//   { id: 12, name: "Jalapeño & Cheese Explosion Momo", price: 190, category: "Cheesy Special Momos", img: "/images/cheese-jalapeno.jpg" },

//   // Dessert Momos
//   { id: 13, name: "Chocolate Lava Momo", price: 150, category: "Dessert Momos", img: "/images/choco-lava.jpg" },
//   { id: 14, name: "Nutella & Banana Momo", price: 160, category: "Dessert Momos", img: "/images/choco-nutella.jpg" },
//   { id: 15, name: "Coconut & Honey Sweet Momo", price: 140, category: "Dessert Momos", img: "/images/choco-coconut.jpg" },

//   // Beverages & Sides
//   { id: 16, name: "Lemon Iced Tea", price: 90, category: "Beverages & Sides", img: "/images/lemon-tea.jpg" },
//   { id: 17, name: "Masala Chai", price: 60, category: "Beverages & Sides", img: "/images/chai.jpg" },
//   { id: 18, name: "Chilli Garlic Dip", price: 30, category: "Beverages & Sides", img: "/images/dip-garlic.jpg" },
//   { id: 19, name: "Spicy Mayo", price: 30, category: "Beverages & Sides", img: "/images/dip-mayo.jpg" },
// ];

// function Menu() {
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const { addToCart } = useCart(); // Use the cart context

//   const categories = ["All", ...new Set(menuItems.map((item) => item.category))];

//   const filteredItems =
//     selectedCategory === "All"
//       ? menuItems
//       : menuItems.filter((item) => item.category === selectedCategory);

//   return (
//     <div className="menu-page">
//       <h2>Our Menu</h2>

//       {/* Category Filter */}
//       <div className="category-buttons">
//         {categories.map((cat) => (
//           <button
//             key={cat}
//             className={selectedCategory === cat ? "active" : ""}
//             onClick={() => setSelectedCategory(cat)}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* Menu Grid */}
//       <div className="menu-grid">
//          {filteredItems.map((item) => (
//           <div key={item.id} className="menu-card">
//             <img src={item.img} alt={item.name} />
//             <h3>{item.name}</h3>
//             <p>₹{item.price}</p>
//             <button onClick={() => addToCart(item)}>Add to Cart</button> {/* Add to cart */}
//           </div>
//         ))} 
//       </div>
//     </div>
//   );
// }

// export default Menu;
import { useState } from "react";
import { useCart } from "../context/CartContext.jsx"; // Cart context
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Menu.css";
import Bbq from "../assets/Bbq.jpg"; // Importing an image for the menu
import Paneer from "../assets/Paneer.jpg";
 // Importing an image for the menu
import Dip from "../assets/Dip.jpg"; // Importing an image for the menu
import Jalap from "../assets/Jalap.jpg"; // Importing an image for the menu
import Banana from "../assets/Banana.jpg"; // Importing an image for the menu
import Garlic from "../assets/Garlic.jpg"; // Importing an image for the menu
import Cheese from "../assets/Cheese.jpg"; // Importing an image for the menu
import Masalatea from "../assets/Masalatea.jpg"; // Importing an image for the menu
import Lemonice from "../assets/Lemonice.jpg"; // Importing an image for the menu
import Periperi from "../assets/Periperi.jpg"; // Importing an image for the menu
import Crispycheesemomo from "../assets/Crispycheesemomo.jpg"; // Importing an image for the menu
import Goldencrunchvegmomo from "../assets/Goldencrunchvegmomo.jpg"; // Importing an image for the menu
import PaneerCornDelightMomo from "../assets/PaneerCornDelightMomo.jpg"; // Importing an image for the menu
import SpicyChickenMomo from "../assets/SpicyChickenMomo.jpg"; // Importing an image for the menu
import Himalayanvegmomo from "../assets/Himalayanvegmomo.jpg"; // Importing an image for the menu
const menuItems = [
  // Signature Steam Momos
  { id: 1, name: "Himalayan Veg Momo", price: 120, category: "Signature Steam Momos", img: Himalayanvegmomo},
  { id: 2, name: "Spicy Chicken Momo", price: 140, category: "Signature Steam Momos", img: SpicyChickenMomo },
  { id: 3, name: "Paneer & Corn Delight Momo", price: 150, category: "Signature Steam Momos", img: PaneerCornDelightMomo},

  // Crispy Fried Momos
  { id: 4, name: "Golden Crunch Veg Momo", price: 130, category: "Crispy Fried Momos", img: Goldencrunchvegmomo },
  { id: 5, name: "Crispy Chicken & Cheese Momo", price: 160, category: "Crispy Fried Momos", img:Crispycheesemomo},
  { id: 6, name: "Peri-Peri Fried Paneer Momo", price: 155, category: "Crispy Fried Momos", img: Periperi },

  // Pan-Fried Tandoori Momos
  { id: 7, name: "Smoky BBQ Chicken Momo", price: 170, category: "Pan-Fried Tandoori Momos", img: Bbq },
  { id: 8, name: "Paneer Tikka Pan-Fried Momo", price: 160, category: "Pan-Fried Tandoori Momos", img: Paneer },
  { id: 9, name: "Garlic Butter Veg Momo", price: 140, category: "Pan-Fried Tandoori Momos", img: Garlic},

  // Cheesy Special Momos
  { id: 10, name: "Molten Cheese Chicken Momo", price: 180, category: "Cheesy Special Momos", img: Cheese},
  { id: 11, name: "Triple Cheese Veg Momo", price: 170, category: "Cheesy Special Momos", img: Goldencrunchvegmomo },
  { id: 12, name: "Jalapeño & Cheese Explosion Momo", price: 190, category: "Cheesy Special Momos", img: Jalap },

  // Dessert Momos
  { id: 13, name: "Chocolate Lava Momo", price: 150, category: "Dessert Momos", img:Crispycheesemomo  },
  { id: 14, name: "Nutella & Banana Momo", price: 160, category: "Dessert Momos", img: Banana },
  { id: 15, name: "Coconut & Honey Sweet Momo", price: 140, category: "Dessert Momos", img:Himalayanvegmomo  },

  // Beverages & Sides
  { id: 16, name: "Lemon Iced Tea", price: 90, category: "Beverages & Sides", img: Lemonice},
  { id: 17, name: "Masala Chai", price: 60, category: "Beverages & Sides", img: Masalatea },
  { id: 18, name: "Chilli Garlic Dip", price: 30, category: "Beverages & Sides", img: Dip },
  // { id: 19, name: "Spicy Mayo", price: 30, category: "Beverages & Sides", img: "/images/dip-mayo.jpg" },
];

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const categories = ["All", ...new Set(menuItems.map((item) => item.category))];

  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  // Handle Add to Cart with toast
  const handleAddToCart = (item) => {
    const quantity = addToCart(item);

    toast.success(
      <div>
        <strong>{item.name}</strong> added to cart! <br />
        Quantity in cart: <strong>{quantity}</strong> <br />
        <span
          style={{ textDecoration: "underline", cursor: "pointer" }}
          onClick={() => navigate("/order")}
        >
          View Orders
        </span>
      </div>,
      {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      }
    );
  };

  return (
    <div className="menu-page">
      <h2>Our Menu</h2>

      {/* Category Filter */}
      <div className="category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={selectedCategory === cat ? "active" : ""}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="menu-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
