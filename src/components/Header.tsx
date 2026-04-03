import {Link} from "react-router-dom";
import Cabinet from "./Cabinet.tsx";

function Header() {
  return (
    <header className="flex justify-around w-full">
      <Link to="/"> Main</Link>
      <Link to="/rooms"> Rooms </Link>
      <Cabinet/>
    </header>
  )
}

export default Header
