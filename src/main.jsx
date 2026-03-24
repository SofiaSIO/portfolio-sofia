// Importe React
import React from "react"

// Importe ReactDOM pour afficher l'application dans la page HTML
import ReactDOM from "react-dom/client"

// Importe le composant principal
import App from "./App"

// Importe le fichier CSS global
import "./index.css"

// Monte l'application React dans la div #root du fichier index.html
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)