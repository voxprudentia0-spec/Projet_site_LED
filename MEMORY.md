# MEMORY - Journal de Bord

## 🧠 Mémoire Vive
Le fichier `MEMORY.md` représente la mémoire vive et le journal de bord du projet. Il est utilisé par tous les agents IA pour assurer la continuité des actions, mémoriser les décisions importantes et suivre l'état d'avancement des tâches en cours.

---

## 📅 Historique des Opérations

### 2026-11-30 - Intégration de la Carte Interactive Leaflet ("Le bâti ancien")
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Remplacement du placeholder cartographique dans [`Website/bati-ancien.html`](file:///c:/Users/user/Documents/Projet_site_LED/Website/bati-ancien.html) par une carte interactive Leaflet.js centrée sur Lutter (`47.4660, 7.3805`) avec fond CartoDB Positron.
  - Création de [`Website/js/bati-map.js`](file:///c:/Users/user/Documents/Projet_site_LED/Website/js/bati-map.js) intégrant les 18 bâtiments géolocalisés répartis en 3 catégories (9 maisons 1535-1562, 8 maisons 1581-1632, 1 édifice remarquable), des marqueurs SVG personnalisés par couleur, des vignettes popup avec photos `.webp` et une légende interactive filtrable.
  - Ajout des styles de la carte, des marqueurs, de la légende responsive et des popups dans [`Website/css/bati-ancien.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/bati-ancien.css).

### 2026-11-30 - Création de la Page "Le bâti ancien" (HTML/CSS/JS)
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Création de [`Website/bati-ancien.html`](file:///c:/Users/user/Documents/Projet_site_LED/Website/bati-ancien.html) en reprenant strictement le Header, le Footer, le fil d'Ariane et la charte graphique de [`Website/histoire-societe.html`](file:///c:/Users/user/Documents/Projet_site_LED/Website/histoire-societe.html).
  - Intégration de la bannière `banniere_bati_ancien.webp` avec titre `H1` « Le bâti ancien » et sous-titre « 1525 ».
  - Ajout des sections « Un village dans le village » (avec encadré de légende dendrochronologie `1562d` et dates inscrites `1554`), du conteneur placeholder de carte interactive (500px), et de la section historique « Deux périodes de construction intensive ».
  - Implémentation de [`Website/css/bati-ancien.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/bati-ancien.css) et [`Website/js/bati-ancien.js`](file:///c:/Users/user/Documents/Projet_site_LED/Website/js/bati-ancien.js) pour le catalogue interactif : barre de 4 boutons visuels (`.webp`) avec état actif accessible, panneau accordéon/tiroir animé affichant la grille secondaire (4 colonnes max sur desktop) chargée depuis `Grid_maison_1`, `Grid_maison_2`, `Grid_edifice` et l'état vide pour `Grid_disparu`.

### 2026-10-30 - Correction du Fil d'Ariane (Numérotation & Séparateur CSS)
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Correction de la structure HTML dans [`Website/histoire-societe.html`](file:///c:/Users/user/Documents/Projet_site_LED/Website/histoire-societe.html) : suppression de la balise `<li>` intermédiaire qui contenait le séparateur `/` et provoquait l'incrémentation erronée de l'ordre de liste (l'élément « Histoire et société » était indexé en 3e position au lieu de la 2e).
  - Modernisation CSS dans [`Website/css/style.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/style.css) : ajout de `list-style: none` et génération du séparateur `/` via pseudo-élément CSS `li + li::before` conforme aux normes W3C ARIA Breadcrumbs.

### 2026-10-30 - Éclaircissement de l'Overlay Bannière & Contour Texte Noir
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Modification de [`Website/css/style.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/style.css) :
    - Réduction de l'opacité et de la noirceur de l'overlay (`.hero-overlay`) pour révéler la gravure et le paysage avec davantage de luminosité et de clarté.
    - Ajout d'un contour noir net (`-webkit-text-stroke: 1.5px #000000`, `paint-order: stroke fill`) et renfort de l'ombre portée multidirectionnelle (`text-shadow`) sur le titre `.hero-title` pour garantir une lisibilité et un contraste parfaits.

### 2026-10-30 - Alignement Menu Header à Gauche (Proximité Logo)
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Modification de [`Website/css/style.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/style.css) : passage de `justify-content: space-between` à `justify-content: flex-start` avec espacement `gap: 2.25rem` sur `.header-container` pour aligner immédiatement les onglets de navigation à côté du logo.
  - Conservation de l'ergonomie mobile : ajout de `margin-left: auto` sur `.mobile-menu-btn` pour maintenir le bouton burger calé à droite sur petits écrans.

### 2026-10-30 - Ajustement Header : Conservation Exclusif du Logo (Suppression du texte)
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Modification de [`Website/histoire-societe.html`](file:///c:/Users/user/Documents/Projet_site_LED/Website/histoire-societe.html) : suppression de la mention textuelle « Lutter et son patrimoine » dans l'en-tête pour ne conserver que l'icône/logo vectoriel avec attribut d'accessibilité `aria-label="Accueil - Patrimoine de Lutter"`.
  - Optimisation CSS dans [`Website/css/style.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/style.css) : ajustement des dimensions (32x32px), centrage, zone de clic tactile confortable et animation de survol cuivrée subtile.

### 2026-10-30 - Implémentation Complète de la Page "Histoire et Société" (HTML/CSS/JS)
- **Agent intervenant :** Agent_dev (Développeur & Expert UI/UX)
- **Actions réalisées :**
  - Création de la page principale [`Website/histoire-societe.html`](file:///c:/Users/user/Documents/Projet_site_LED/Website/histoire-societe.html) respectant fidèlement la hiérarchie visuelle imposée :
    1. **Barre de navigation (Menu supérieur) :** 7 onglets (« Accueil », « Visiter Lutter », « Le bâti ancien », « L'art d'habiter », « Histoire et société », « Environnement », « Qui sommes nous ? ») avec composant Header fixe (fond transparent initialement, passage au fond blanc + ombre portée au scroll > 50px, accent cuivre `#B87333` et menu burger mobile).
    2. **Bannière visuelle :** Intégration de `Images/patrimoine-lutter.fr_histoire-societe-bandeau.webp` avec superposition textuelle cinématique « HISTOIRE et SOCIETE ».
    3. **Fil d'Ariane & Sous-titre :** Breadcrumb interactif et sous-titre patrimonial « Un voyage dans le temps. ».
    4. **Section descriptive :** Rendu typographique éditorial avec lettrine et mise en valeur des 3 paragraphes historiques contextuels.
    5. **Grille de navigation secondaire (3x3 / 7 chapitres) :** Cartes interactives aux coins arrondis, effet de zoom image, liseré et survol cuivré `#B87333` pour les 7 thématiques (Biegenwald, Pouvoirs & institutions, Château du Blochmont, Mariabrunn, Cultures & forêts, Industries, Démographie).
    6. **Pied de page (Footer) :** Conforme à `TEMPLATE.md` (fond `#000000`, 3 badges/logos partenaires à gauche, 4 liens discrets à droite).
  - Modularité : Création de la feuille de styles centralisée [`Website/css/style.css`](file:///c:/Users/user/Documents/Projet_site_LED/Website/css/style.css) et du script [`Website/js/main.js`](file:///c:/Users/user/Documents/Projet_site_LED/Website/js/main.js).

### 2026-10-30 - Alignement Strict de la Page 5 (Histoire & Société) sur le Schéma PDF/SVG
- **Agent intervenant :** Agent_sec (Secrétariat & Documentation)
- **Actions réalisées :**
  - Mise à jour du schéma vectoriel [`ORGANIGRAMME.svg`](file:///c:/Users/user/Documents/Projet_site_LED/ORGANIGRAMME.svg) pour répercuter exactement les 7 sous-sections de la page 5 définies dans [`ORGANIGRAMME.md`](file:///c:/Users/user/Documents/Projet_site_LED/ORGANIGRAMME.md) :
    1. **Biegenwald :** Histoire du ban, toponymie & seigneurie.
    2. **Pouvoirs & institutions :** Justice, administration, corporations & vie commune.
    3. **Château du Blochmont :** Forteresse féodale, seigneurs & événements.
    4. **Mariabrunn :** Lieu-dit historique, sanctuaire & dévotion.
    5. **Cultures & forêts :** Terroirs agricoles, forêts & droit d'usage.
    6. **Industries & Métiers :** Moulins, scieries, artisanat traditionnel.
    7. **Démographie :** Évolution de la population, généalogie & recensements.
  - Recompilation vectorielle du PDF : [`ORGANIGRAMME.pdf`](file:///c:/Users/user/Documents/Projet_site_LED/ORGANIGRAMME.pdf).

### 2026-10-30 - Génération Initiale du Schéma Visuel de l'Organigramme (PDF & SVG)
- **Agent intervenant :** Agent_sec (Secrétariat & Documentation)
- **Actions réalisées :**
  - Création initiale de l'arborescence vectorielle 7 colonnes et export PDF A3 paysage.
