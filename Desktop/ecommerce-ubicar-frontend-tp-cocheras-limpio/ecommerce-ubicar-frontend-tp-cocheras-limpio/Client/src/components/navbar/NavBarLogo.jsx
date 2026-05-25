import { Link } from "react-router-dom";
import logo from "../../assets/UbiCar.svg";

function NavbarLogo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <img
        src={logo}
        alt="Logo UbiCar"
        className="h-12 w-12 object-contain"
      />

      <span className="text-xl font-bold text-blue-950">
        UbiCar
      </span>
    </Link>
  );
}

export default NavbarLogo;