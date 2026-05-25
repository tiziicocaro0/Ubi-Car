import { Link } from "react-router-dom";

function NavbarIconButton({ to, icon, label }) {
  return (
    <Link
      to={to}   //Andá a la ruta que venga en la prop to.
      aria-label={label}
      title={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-xl text-gray-700 transition hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700"
    >
      {icon}
    </Link>
  );
}


export default NavbarIconButton;