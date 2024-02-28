import { Link } from "react-router-dom"

function Navbar() {
  return (
    <>
      <ul>
        <Link to="/">Home</Link>
        <CustomLink to="/locations">Locations</CustomLink>
        <CustomLink to="/forecast">Forecast</CustomLink>
        <CustomLink to="/settings">Settings</CustomLink>
      </ul>
    </>    
  )
}

// eslint-disable-next-line no-unused-vars
function CustomLink ({to, children, ...props}) {
  const path = window.location.pathname
  return (
    <li className={path == to ? "active" : ""}>
      <Link to={to} >{children}</Link>
    </li>
  )
}

export default Navbar
    