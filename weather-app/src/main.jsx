// Performing necessary imports
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  // Wrapping the App component with the React.StrictMode component for identifying potential issues in the application
  <React.StrictMode>  
    {/* Wrapping the App component with the BrowserRouter component for page routing */}
    <BrowserRouter>
    {/* Rendering the App component */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
