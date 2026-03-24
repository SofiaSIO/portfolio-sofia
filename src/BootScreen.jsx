// useEffect pour lancer des actions automatiques
// useState pour faire évoluer le nombre de lignes affichées
import { useEffect, useState } from "react"

function BootScreen({ onDone }) {
  // Tableau de lignes affichées pendant le démarrage
  const lines = [
    "SYSTÈME VÉHICULE INTELLIGENT",
    "--------------------------------",
    "Initialisation des capteurs…",
    "Vérification des modules IA…",
    "Connexion au système central…",
    "Chargement du profil : Sofia Mabrouki",
    "Statut : Étudiante en BTS SIO SLAM",
    "Objectif : Intelligence Artificielle",
    "--------------------------------",
    "SYSTÈME OPÉRATIONNEL",
  ]

  // count = nombre de lignes affichées
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Tant qu'on n'a pas affiché toutes les lignes,
    // on en ajoute une toutes les 380 ms
    if (count < lines.length) {
      const timer = setTimeout(() => {
        setCount(count + 1)
      }, 380)

      return () => clearTimeout(timer)
    }

    // Quand toutes les lignes sont affichées,
    // on attend un peu puis on lance le dashboard
    if (count === lines.length) {
      const finishTimer = setTimeout(() => {
        onDone()
      }, 1100)

      return () => clearTimeout(finishTimer)
    }
  }, [count, lines.length, onDone])

  return (
    <div className="boot-container">
      {/* Fond décoratif du boot : scan, capteurs, câbles, volant */}
      <div className="boot-hud-bg">
        <div className="boot-scan-line" />

        <div className="boot-sensor boot-sensor-1" />
        <div className="boot-sensor boot-sensor-2" />
        <div className="boot-sensor boot-sensor-3" />

        <div className="boot-hud-left" />
        <div className="boot-hud-right" />

        {/* Câbles lumineux animés */}
        <div className="boot-cable boot-cable-1">
          <span className="boot-cable-flow" />
        </div>
        <div className="boot-cable boot-cable-2">
          <span className="boot-cable-flow" />
        </div>
        <div className="boot-cable boot-cable-3">
          <span className="boot-cable-flow" />
        </div>
        <div className="boot-cable boot-cable-4">
          <span className="boot-cable-flow" />
        </div>

        {/* Petits points lumineux reliés aux câbles */}
        <div className="boot-cable-node boot-node-1" />
        <div className="boot-cable-node boot-node-2" />
        <div className="boot-cable-node boot-node-3" />

        {/* Décor bas de l'écran : volant */}
        <div className="boot-wheel-arc" />
        <div className="boot-wheel-center" />
      </div>

      {/* Boîte principale contenant le texte du boot */}
      <div className="boot-panel">
        <pre>
          {/* On affiche seulement les lignes déjà "chargées" */}
          {lines.slice(0, count).map((line, index) => (
            <div
              key={index}
              className={
                // La dernière ligne clignote quand tout est affiché
                index === lines.length - 1 && count === lines.length
                  ? "blink"
                  : ""
              }
            >
              {line}
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}

export default BootScreen