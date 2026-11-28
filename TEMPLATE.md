# Spécifications Graphiques & Composants (Template)

Ce document définit les normes graphiques, la charte de style et les spécifications fonctionnelles des composants transversaux du site web de Lutter.

---

## 🎨 Principes Généraux
- **Cohérence globale :** Le Header et le Footer doivent être strictement identiques sur l'ensemble des pages du site.
- **Palette de base :**
  - Noir profond : `#000000`
  - Blanc pur : `#FFFFFF`
  - Accent Cuivre : `#B87333` (utilisé pour les surlignages, survol et accents patrimoniaux)
- **Typographie & Lisibilité :** Privilégier une typographie sans-serif moderne, élégante et lisible sur desktop comme sur mobile.

---

Template général su site : 



## 1. COMPOSANT : HEADER (En-tête de page)

### A. Structure (HTML)
- **Titre principal / Logo textuel :** `"Lutter et son patrimoine"`
- **Navigation principale :** 7 liens de menu :
  1. Accueil
  2. Visiter Lutter
  3. Le bâti ancien
  4. L’art d’habiter
  5. Histoire et société
  6. Environnement
  7. Qui sommes-nous ?

### B. Style Initial (CSS - Au chargement / Haut de page)
- **Position :** Fixe en haut de l'écran (`position: fixed; top: 0; left: 0; width: 100%; z-index: 1000;`).
- **Arrière-plan :** Transparent ou fondu dégradé subtil pour garantir la lisibilité sur l'image ou la bannière d'arrière-plan.
- **Couleur du texte :** Blanc (`#FFFFFF`).
- **Transition :** Transition fluide (`transition: all 0.3s ease;`) pour adoucir le changement d'état au scroll.

### C. Comportements & Interactions (JS / CSS)
- **Survol des liens (Hover) :**
  - Soulignement ou accentuation avec la couleur cuivre (`#B87333`).
- **Défilement vers le bas (Scroll) :**
  - Dès détection d'un scroll (`window.scrollY > 50` ou similaire via JavaScript ou classe CSS `.scrolled`) :
    - Arrière-plan : **Blanc** (`#FFFFFF`) avec ombre portée légère (`box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);`).
    - Couleur du texte : **Noir** (`#000000`).
  - Dès retour en haut de page (`window.scrollY === 0`), le Header reprend son état initial transparent avec texte blanc.

---

## 2. COMPOSANT : FOOTER (Pied de page)

### A. Style Général
- **Couleur d'arrière-plan :** Noir (`#000000`).
- **Couleur du texte :** Blanc (`#FFFFFF`).
- **Mise en page :** Deux colonnes distinctes (`display: flex; justify-content: space-between; align-items: center;` avec adaptation en colonne sur écran mobile).

### B. Colonne Gauche (Identité & Partenaires)
- **Mention de copyright :** `"Copyright 2026"`
- **Bloc Logos :** 3 emplacements pour logos alignés horizontalement (format SVG ou PNG optimisé) :
  1. *Logo de l’association* `[Placeholder Image / logo-association.svg]`
  2. *Logo du village de Lutter* `[Placeholder Image / logo-lutter.svg]`
  3. *Logo ComCom (Communauté de Communes)* `[Placeholder Image / logo-comcom.svg]`

### C. Colonne Droite (Navigation Secondaire & Liens Externes)
Liste de 4 liens sous forme de boutons discrets (boutons invisibles sans bordure ni fond, texte blanc, effet cuivre au survol) :
1. Qui sommes-nous ?
2. Nous contacter
3. Site de Marc
4. Site de la commune de Lutter
