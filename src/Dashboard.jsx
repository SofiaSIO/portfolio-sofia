// useState permet de savoir quelle section du portfolio est active
import { useState } from "react"

// Objet contenant toutes les sections du dashboard
// Chaque section a :
// - title = grand titre
// - subtitle = sous-titre
// - tag = petit badge en haut
// - content = contenu affiché à droite
const sections = {
  accueil: {
  title: "Sofia Mabrouki",
  subtitle: "Bienvenue sur le portfolio d'une étudiante en BTS SIO option SLAM",
  tag: "Interface principale",
  content: null
},
  parcours: {
    title: "Parcours",
    subtitle: "Parcours scolaire et professionnel",
    tag: "Trajectoire",
    content: (
      <>
        <div className="parcours-block scolaire">
          <div className="parcours-label">Parcours scolaire</div>

          <p><strong>2024 - 2026</strong></p>
          <h3>BTS SIO - Option SLAM</h3>
          <p>
            Je suis actuellement en deuxième année de BTS SIO (Services
            Informatiques aux Organisations), option SLAM (Solutions Logicielles et
            Applications Métiers).
          </p>
          <p>
            Cette formation me permet de développer des compétences en
            développement d’applications, en bases de données et en
            programmation.
          </p>

          <div className="stage-separator"></div>

          <p><strong>Avant le BTS</strong></p>
          <h3>Cycle préparatoire international intégré - ESIGELEC Rouen</h3>
          <p>
            J’ai suivi un cycle préparatoire international intégré, qui m’a
            permis de découvrir l’enseignement supérieur et de consolider mes
            bases scientifiques avant de m’orienter vers l’informatique.
          </p>

          <div className="stage-separator"></div>

          <p><strong>Avant l’enseignement supérieur</strong></p>
          <h3>Baccalauréat général</h3>
          <p>
            J’ai obtenu un baccalauréat général avec les spécialités
            mathématiques et physique-chimie.
          </p>
        </div>

        <div className="parcours-block pro">
          <div className="parcours-label">Parcours professionnel</div>

          <p className="stage-title">Stage de première année</p>
          <h3>Assistante digital & e-commerce</h3>
          <p>
            Lors de ma première année de BTS, j’ai réalisé un stage en tant
            qu’assistante digital et support e-commerce.
          </p>
          <p>
            Ce stage n’était pas directement orienté vers le développement,
            mais il m’a permis de développer des compétences
            transversales comme la communication, l’organisation, le sens des
            responsabilités et le travail en équipe.
          </p>

          <div className="stage-separator"></div>

          <p className="stage-title">Stage de deuxième année</p>
          <h3>Développement d’application - MonTempsDeTravail</h3>
          <p>
            Participation à l’évolution d’une application de gestion du temps
            de travail utilisée par la commune de Taverny.
          </p>
          <p>
            Ce stage est détaillé dans la section "Projet", où je présente les
            fonctionnalités développées et les compétences mobilisées.
          </p>
        </div>

        <div className="parcours-block objectif">
          <div className="parcours-label">Objectif</div>
          <p>
            Après le BTS, je souhaite poursuivre mes études en informatique
            afin de me spécialiser dans l’intelligence artificielle, un
            domaine qui m’intéresse particulièrement.
          </p>
        </div>
      </>
    ),
  },

  competences: {
    title: "Compétences",
    subtitle: "Compétences techniques et tableau de synthèse",
    tag: "Système technique",
    content: (
      <>
        <div className="cards-grid">
          <div className="info-card">
            <h3>Frontend</h3>
            <ul>
              <li>HTML / CSS</li>
              <li>JavaScript</li>
              <li>React</li>
            </ul>
            <p>
              Création d’interfaces dynamiques et structurées, avec une
              attention particulière portée à l’expérience utilisateur.
            </p>
          </div>

          <div className="info-card">
            <h3>Backend</h3>
            <ul>
              <li>PHP</li>
            </ul>
            <p>
              Développement de fonctionnalités côté serveur et gestion de la
              logique métier.
            </p>
          </div>

          <div className="info-card">
            <h3>Base de données</h3>
            <ul>
              <li>MySQL</li>
              <li>MariaDB</li>
              <li>SQL</li>
            </ul>
            <p>
              Conception et exploitation de bases de données, création de
              requêtes pour filtrer et organiser les données.
            </p>
          </div>

          <div className="info-card">
            <h3>Outils</h3>
            <ul>
              <li>GitLab</li>
              <li>VS Code</li>
            </ul>
            <p>
              Utilisation d’outils de développement pour organiser le travail,
              suivre les modifications et collaborer sur un projet.
            </p>
          </div>
        </div>

        <h3 style={{ marginTop: "40px" }}>Tableau de synthèse E5</h3>

        <p>
          Ce tableau présente les compétences mobilisées durant ma formation et
          mes stages.
        </p>

        <a
          href="/Tableau_E5_Sofia_Mabrouki.pdf"
          target="_blank"
          rel="noreferrer"
          className="nav-btn"
        >
          Ouvrir le tableau de synthèse
        </a>
      </>
    ),
  },

  projet: {
    title: "Projet principal",
    subtitle: "MonTempsDeTravail",
    tag: "Projet E5",
    content: (
      <>
        <a
          href="/Rapport_Stage_Sofia_VERSION_ULTRA_DETAILLEE.pdf"
          target="_blank"
          rel="noreferrer"
          className="nav-btn"
          style={{ display: "inline-block", marginTop: "10px", marginBottom: "20px" }}
        >
          Ouvrir le rapport de stage
        </a>
        <h3>Contexte</h3>
        <p>
          MonTempsDeTravail est une application utilisée par la commune de
          Taverny pour gérer le temps de travail des agents du périscolaire.
          Elle permet de suivre les plannings, les absences et les heures
          effectuées.
        </p>

        <h3>Objectif</h3>
        <p>
          L’objectif de mon intervention était de faire évoluer une application
          existante afin de l’adapter aux besoins des utilisateurs et
          d’améliorer certaines fonctionnalités.
        </p>

        <h3>Technologies utilisées</h3>
        <ul>
          <li>React (interface)</li>
          <li>PHP (backend)</li>
          <li>MySQL / MariaDB (base de données)</li>
          <li>GitLab (gestion du projet)</li>
        </ul>

        <h3>Missions réalisées</h3>
        <ul>
          <li>Ajout d’un sélecteur de service lors de l’ajout d’un employé</li>
          <li>Filtrage des employés selon le service de l’utilisateur connecté</li>
          <li>Sélection automatique du service selon le rôle utilisateur</li>
          <li>Modification du système de sélection des profils</li>
          <li>Amélioration de l’affichage des heures</li>
        </ul>

        <h3>Compétences mobilisées</h3>
        <p>
          Ce projet m’a permis de travailler sur une application réelle en
          combinant frontend, backend et base de données. J’ai également appris
          à comprendre un code existant et à proposer des améliorations
          adaptées aux besoins des utilisateurs.
        </p>
      </>
    ),
  },

  veille: {
    title: "Veille technologique",
    subtitle: "Intelligence artificielle dans les véhicules intelligents",
    tag: "Analyse IA",
    content: (
      <>
        <h3>Introduction</h3>
        <p>
          Ma veille technologique porte sur l’utilisation de l’intelligence
          artificielle dans les véhicules intelligents, notamment dans les
          systèmes d’aide à la conduite et la conduite autonome. Ce domaine
          connaît une évolution rapide et représente un enjeu majeur pour
          l’avenir de la mobilité et de la sécurité routière.
        </p>

        <h3>Pourquoi ce sujet</h3>
        <p>
          J’ai choisi ce sujet car je souhaite me spécialiser dans
          l’intelligence artificielle appliquée au domaine automobile.
          Cette technologie me semble particulièrement intéressante car elle
          permet de répondre à des problématiques concrètes, comme la réduction
          des accidents et l’amélioration de la conduite.
        </p>

        <h3>Fonctionnement de l’intelligence artificielle</h3>
        <p>
          Les véhicules intelligents utilisent plusieurs capteurs pour analyser
          leur environnement : caméras, radars et lidars. Les données collectées
          sont ensuite traitées par des algorithmes d’intelligence artificielle
          which allow them to detect obstacles, recognize objects and
          make decisions in real-time.
        </p>

        <ul>
          <li>Caméras : analyse visuelle de l’environnement</li>
          <li>Radar : mesure des distances</li>
          <li>Lidar : cartographie en 3D</li>
        </ul>

        <h3>Applications concrètes</h3>
        <ul>
          <li>Freinage automatique d’urgence</li>
          <li>Maintien dans la voie</li>
          <li>Régulateur de vitesse adaptatif</li>
          <li>Stationnement automatique</li>
          <li>Conduite autonome partielle ou totale</li>
        </ul>
        <h3>Limites actuelles</h3>
        <p>
          Malgré les progrès, ces systèmes présentent encore des limites. Ils
          peuvent être perturbés par les conditions météorologiques, des erreurs
          de détection ou des situations complexes. De plus, la question de la
          responsabilité en cas d’accident reste un enjeu important.
        </p>
        <h3>Outils de veille utilisés</h3>
        <p>
          Pour suivre l’évolution de ce domaine, j’utilise des flux RSS qui me
          permettent de recevoir automatiquement les dernières actualités sur
          l’intelligence artificielle et l’automobile. Ces flux s’ouvrent sous
          forme de données XML dans le navigateur, mais ils sont exploités comme
          outils de veille pour suivre régulièrement les nouvelles publications.
        </p>

        <h3>Sources suivies</h3>
        <ul>
          <li>
            <a href="https://www.frandroid.com/feed" target="_blank" rel="noreferrer">
              Frandroid (actualité technologique)
            </a>
          </li>
          <li>
            <a href="https://www.numerama.com/feed/" target="_blank" rel="noreferrer">
              Numerama (innovation et intelligence artificielle)
            </a>
          </li>
          <li>
            <a href="https://www.usine-digitale.fr/arc/outboundfeeds/rss/" target="_blank" rel="noreferrer">
              Usine Digitale (technologies et industrie)
            </a>
          </li>
        </ul>

        <h3>Article analysé</h3>
        <p>
          Dans le cadre de ma veille, j’ai également étudié un article de
          Bpifrance intitulé <em>« L’IA, moteur de la révolution du secteur automobile »</em>.
          Cet article montre que l’intelligence artificielle transforme
          progressivement le secteur automobile, notamment grâce à l’automatisation,
          à l’analyse des données et au développement des véhicules autonomes.
        </p>

        <a
          href="https://bigmedia.bpifrance.fr/nos-dossiers/lia-moteur-de-la-revolution-du-secteur-automobile"
          target="_blank"
          rel="noreferrer"
          className="nav-btn"
          style={{
            display: "inline-block",
            marginTop: "10px",
            marginBottom: "20px",
          }}
        >
          Consulter l’article analysé
        </a>

        <h3>Conclusion</h3>
        <p>
          Cette veille m’a permis de mieux comprendre le fonctionnement et les
          enjeux de l’intelligence artificielle dans les véhicules intelligents.
          Elle confirme mon intérêt pour ce domaine ainsi que mon projet de
          poursuite d’études dans l’intelligence artificielle appliquée au
          domaine automobile.
        </p>
      </>
    ),
    veille: {
  title: "Veille technologique",
  subtitle: "Intelligence artificielle dans les véhicules intelligents",
  tag: "Analyse IA",
  content: (
    <>
      <h3>Introduction</h3>
      <p>
        Ma veille technologique porte sur l’utilisation de l’intelligence
        artificielle dans les véhicules intelligents, notamment dans les
        systèmes d’aide à la conduite et la conduite autonome. Ce domaine
        connaît une évolution rapide et représente un enjeu majeur pour
        l’avenir de la mobilité et de la sécurité routière.
      </p>

      <h3>Pourquoi ce sujet</h3>
      <p>
        J’ai choisi ce sujet car je souhaite me spécialiser dans
        l’intelligence artificielle appliquée au domaine automobile.
        Cette technologie me semble particulièrement intéressante car elle
        permet de répondre à des problématiques concrètes, comme la réduction
        des accidents et l’amélioration de la conduite.
      </p>

      <h3>Fonctionnement de l’intelligence artificielle</h3>
      <p>
        Les véhicules intelligents utilisent plusieurs capteurs pour analyser
        leur environnement : caméras, radars et lidars. Les données collectées
        sont ensuite traitées par des algorithmes d’intelligence artificielle
        qui permettent de détecter les obstacles, reconnaître les objets et
        prendre des décisions en temps réel.
      </p>

      <ul>
        <li>Caméras : analyse visuelle de l’environnement</li>
        <li>Radar : mesure des distances</li>
        <li>Lidar : cartographie en 3D</li>
      </ul>

      <h3>Applications concrètes</h3>
      <ul>
        <li>Freinage automatique d’urgence</li>
        <li>Maintien dans la voie</li>
        <li>Régulateur de vitesse adaptatif</li>
        <li>Stationnement automatique</li>
        <li>Conduite autonome partielle ou totale</li>
      </ul>

      <h3>Limites actuelles</h3>
      <p>
        Malgré les progrès, ces systèmes présentent encore des limites. Ils
        peuvent être perturbés par les conditions météorologiques, des erreurs
        de détection ou des situations complexes. De plus, la question de la
        responsabilité en cas d’accident reste un enjeu important.
      </p>

      <h3>Outils de veille utilisés</h3>
      <p>
        Pour suivre l’évolution de ce domaine, j’utilise des flux RSS qui me
        permettent de recevoir automatiquement les dernières actualités sur
        l’intelligence artificielle et l’automobile. Ces flux s’ouvrent sous
        forme de données XML dans le navigateur, mais ils sont exploités comme
        outils de veille pour suivre régulièrement les nouvelles publications.
      </p>

      <h3>Sources suivies</h3>
      <ul>
        <li>
          <a href="https://www.frandroid.com/feed" target="_blank" rel="noreferrer">
            Frandroid (actualité technologique)
          </a>
        </li>
        <li>
          <a href="https://www.numerama.com/feed/" target="_blank" rel="noreferrer">
            Numerama (innovation et intelligence artificielle)
          </a>
        </li>
        <li>
          <a href="https://www.usine-digitale.fr/arc/outboundfeeds/rss/" target="_blank" rel="noreferrer">
            Usine Digitale (technologies et industrie)
          </a>
        </li>
      </ul>

      <h3>Article analysé</h3>
      <p>
        Dans le cadre de ma veille, j’ai également étudié un article de
        Bpifrance intitulé <em>« L’IA, moteur de la révolution du secteur automobile »</em>.
        Cet article montre que l’intelligence artificielle transforme
        progressivement le secteur automobile, notamment grâce à l’automatisation,
        à l’analyse des données et au développement des véhicules autonomes.
      </p>

      <a
        href="https://bigmedia.bpifrance.fr/nos-dossiers/lia-moteur-de-la-revolution-du-secteur-automobile"
        target="_blank"
        rel="noreferrer"
        className="nav-btn"
        style={{
          display: "inline-block",
          marginTop: "10px",
          marginBottom: "20px",
        }}
      >
        Consulter l’article analysé
      </a>

      <h3>Conclusion</h3>
      <p>
        Cette veille m’a permis de mieux comprendre le fonctionnement et les
        enjeux de l’intelligence artificielle dans les véhicules intelligents.
        Elle confirme mon intérêt pour ce domaine ainsi que mon projet de
        poursuite d’études dans l’intelligence artificielle appliquée au
        domaine automobile.
      </p>
    </>
  ),
},
  },
  contact: {
    title: "Contact",
    subtitle: "Informations",
    tag: "Canal",
    content: (
      <>
        <p>
          Cette section regroupe mes principaux moyens de contact ainsi que les
          liens utiles liés à mon profil.
        </p>

        <ul>
          <li>Email : sofia.mabrouki.sio@gmail.com</li>
        </ul>
      </>
    ),
  },
}

function Dashboard() {
  const [activeSection, setActiveSection] = useState("accueil")

  return (
    <>
      <div className="after-hud-bg">
        <div className="after-cable after-cable-1">
          <span className="after-cable-flow" />
        </div>
        <div className="after-cable after-cable-2">
          <span className="after-cable-flow" />
        </div>
        <div className="after-cable after-cable-3">
          <span className="after-cable-flow" />
        </div>
        <div className="after-cable after-cable-4">
          <span className="after-cable-flow" />
        </div>

        <div className="after-node node-1" />
        <div className="after-node node-2" />
        <div className="after-node node-3" />
      </div>

      <div className="portfolio-shell wow-shell">
        <aside className="sidebar wow-sidebar">
          <div className="sidebar-title">Interface Portfolio</div>

          <div className="sidebar-radar">
            <div className="radar-ring r1"></div>
            <div className="radar-ring r2"></div>
            <div className="radar-ring r3"></div>
            <div className="radar-sweep"></div>
            <div className="radar-dot d1"></div>
            <div className="radar-dot d2"></div>
            <div className="radar-dot d3"></div>
          </div>

          <button
            className={activeSection === "accueil" ? "nav-btn active" : "nav-btn"}
            onClick={() => setActiveSection("accueil")}
          >
            Accueil
          </button>

          <button
            className={activeSection === "parcours" ? "nav-btn active" : "nav-btn"}
            onClick={() => setActiveSection("parcours")}
          >
            Parcours
          </button>

          <button
            className={activeSection === "competences" ? "nav-btn active" : "nav-btn"}
            onClick={() => setActiveSection("competences")}
          >
            Compétences
          </button>

          <button
            className={activeSection === "projet" ? "nav-btn active" : "nav-btn"}
            onClick={() => setActiveSection("projet")}
          >
            Projet
          </button>

          <button
            className={activeSection === "veille" ? "nav-btn active" : "nav-btn"}
            onClick={() => setActiveSection("veille")}
          >
            Veille
          </button>

          <button
            className={activeSection === "contact" ? "nav-btn active" : "nav-btn"}
            onClick={() => setActiveSection("contact")}
          >
            Contact
          </button>
        </aside>

        <main className="main-panel wow-main-panel">
          <div className="top-bar wow-top-bar">
            <span className="top-badge">Système actif</span>
            <span className="top-badge">Mode : Portfolio E5</span>
            <span className="top-badge">Objectif : IA</span>
          </div>

          <section
            className={
              activeSection === "accueil"
                ? "hero-panel wow-hero-panel hero-full"
                : "hero-panel wow-hero-panel"
            }
          >
            <div className="hero-grid">
              <div>
                <span className="hero-tag">
                  {sections[activeSection].tag}
                </span>

                <h1 className="main-title wow-title">
                  {sections[activeSection].title}
                </h1>

                <p className="main-subtitle">
                  {sections[activeSection].subtitle}
                </p>
              </div>

              <div className="hero-orb-panel">
                <div className="hero-orb"></div>
                <div className="hero-orb-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </section>

          {sections[activeSection].content && (
            <section className="content-panel wow-content-panel">
              <div className="screen-frame"></div>
              {sections[activeSection].content}
            </section>
          )}
        </main>
      </div>
    </>
  )
}

export default Dashboard