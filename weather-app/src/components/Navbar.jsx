// Performing necessary imports
import { Link } from "react-router-dom"
import Button from "./Button"
import { useContext } from "react"
import { ThemeContext } from "../App"

//component for the navbar
export default function Navbar() {

  const { theme, setTheme } = useContext(ThemeContext)

  return (

        //each link is a button that links to a different page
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

  )
}

//tracks which page is currently selected
// eslint-disable-next-line no-unused-vars
function CustomLink ({to, children, ...props}) {
  const path = window.location.pathname
  return (
    <li className={path == to ? "active" : ""}>
      <Link to={to} >{children}</Link>
    </li>
  )
}
