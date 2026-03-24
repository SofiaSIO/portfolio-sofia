// useState permet de gérer un état dans React
import { useState } from "react"

// Importe l'écran de démarrage
import BootScreen from "./BootScreen"

// Importe le dashboard principal
import Dashboard from "./Dashboard"

function App() {
  // État qui dit si le démarrage est terminé ou non
  const [bootFinished, setBootFinished] = useState(false)

  return (
    <>
      {/* Tant que le boot n'est pas terminé, on affiche le BootScreen */}
      {!bootFinished && (
        <BootScreen onDone={() => setBootFinished(true)} />
      )}

      {/* Une fois le boot terminé, on affiche le Dashboard */}
      {bootFinished && <Dashboard />}
    </>
  )
}

export default App