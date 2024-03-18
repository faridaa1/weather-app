import { Link } from "react-router-dom"
import Button from "./Button"
import { useContext } from "react"
import { ThemeContext } from "../App"

function Navbar() {

  const { theme, setTheme } = useContext(ThemeContext)

  return (
    // <ThemeContext.Provider value = {{theme, setTheme}}>
    //   <div id = {theme}>
        <ul className="navbar-container">
          <Link className="navbar-link"  to="/">
            <Button iconPath={"../src/assets/buttonIcons/home-dark.svg"} text={"Home"}/>
          </Link>
          <CustomLink className="navbar-link" to="/locations">
            <Button iconPath={"../src/assets/buttonIcons/location-dark.svg"} text={"Locations"}/>
          </CustomLink>
          <CustomLink className="navbar-link"  to="/forecast">
            <Button iconPath={"../src/assets/buttonIcons/forcast-dark.svg"} text={"Forecast"}/>
          </CustomLink>
          <CustomLink className="navbar-link"  to="/settings">
            <Button iconPath={"../src/assets/buttonIcons/settings-dark.svg"} text={"Settings"}/>
          </CustomLink>
          
        </ul>  
      //* </div>
    //</ThemeContext.Provider> */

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
