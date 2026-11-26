import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaUser } from "react-icons/fa";

const links = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/products" },
];

const Navbar = () => {
  return (
    <header className="bg-primary text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-xl font-bold">
          Sindhi <span className="text-gold">Dress Store</span>
        </Link>

        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "text-gold font-semibold" : "hover:text-gold"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-lg">
          <Link to="/wishlist" className="hover:text-gold"><FaHeart /></Link>
          <Link to="/cart" className="hover:text-gold"><FaShoppingCart /></Link>
          <Link to="/sign-in" className="hover:text-gold"><FaUser /></Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;