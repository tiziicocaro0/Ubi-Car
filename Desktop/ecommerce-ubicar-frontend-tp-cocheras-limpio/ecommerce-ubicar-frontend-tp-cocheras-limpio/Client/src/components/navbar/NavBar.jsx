import { useLocation, useNavigate } from "react-router-dom";
import { IoHeartOutline, IoCartOutline } from "react-icons/io5";
import SearchBar from "../SearchBar";
import NavbarLogo from "./NavBarLogo";
import NavbarIconButton from "./NavBarIconButton";
import UserMenu from "./UserMenu";
import AuthButtons from "./AuthButtons";




const NavBar = ({user, setUser, onSearch}) => {

    const location = useLocation();  //Esto guarda la ruta actual.
    const navigate = useNavigate();  //Esto te permite navegar desde código.


    const isHome = location.pathname === "/" || location.pathname === "/home";  //¿Estoy en / o en /home?
    const isCart = location.pathname === "/carrito";  //¿Estoy en /carrito?
    const isLogin = location.pathname === "/login";  //¿Estoy en /login?
    const isRegister = location.pathname === "/registro";  //¿Estoy en /registro?

    const hasSearchParams = location.search !== "";

    const shouldShowSearch =
    (!isHome || hasSearchParams) && !isCart && !isLogin && !isRegister;  //Muestro la barra de búsqueda si no estoy en Home o si estoy en Home pero con parámetros de búsqueda, y además no estoy en Carrito, Login ni Registro.

      const handleLogout = () => {  //Esta función se la pasás al menú desplegable
        setUser(null);
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        navigate("/");
    };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        <NavbarLogo />

        {shouldShowSearch && <SearchBar variant="compact" />}  {/* Si shouldShowSearch es true, muestra la barra de búsqueda. Si es false, no la muestra. */}

        <div className="flex items-center gap-3">
          <NavbarIconButton
            to="/favoritos"
            icon={<IoHeartOutline />}
            label="Favoritos"
          />

          <NavbarIconButton
            to="/carrito"
            icon={<IoCartOutline />}
            label="Carrito"
          />

           

          {user ? (  // Si el usuario está logueado, muestra el menú de usuario
            <UserMenu user={user} onLogout={handleLogout} />
          ) : (  // Si el usuario no está logueado, muestra los botones de login y registro
            <AuthButtons />
          )}

        </div>
      </nav>
    </header>
  )
}

export default NavBar;
