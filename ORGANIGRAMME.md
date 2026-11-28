# Organigramme et Arborescence du Site Web

Ce document définit la structure hiérarchique, les routes prévues, les relations parent-enfant et le plan de navigation du site patrimonial de Lutter. Il sert de spécification technique d'architecture de l'information pour les agents IA et les développeurs.

---

## 🗺️ Schéma Global de l'Arborescence

```mermaid
graph TD
    Root["Site Lutter Patrimoine"] --> Accueil["1. Accueil (index.html)"]
    Root --> Visiter["2. Visiter Lutter (visiter.html)"]
    Root --> Bati["3. Le Bâti Ancien (bati-ancien.html)"]
    Root --> Habiter["4. L'Art d'Habiter (art-habiter.html)"]
    Root --> Histoire["5. Histoire et Société (histoire-societe.html)"]
    Root --> Environnement["6. Environnement (environnement.html)"]
    Root --> About["7. Qui Sommes-Nous ? (qui-sommes-nous.html)"]

    %% Sous-niveaux Bâti Ancien
    Bati --> Periode1["Période 1 : 1535 - 1562"]
    Bati --> Periode2["Période 2 : 1581 - 1632"]
    Bati --> Edifices["Édifices remarquables"]
    Bati --> Disparues["Maisons disparues (Archives photos)"]

    %% Sous-niveaux Art d'habiter
    Habiter --> Pierre["Ouvrages de pierre"]
    Habiter --> Bois["Ouvrages en bois"]
    Habiter --> Charpentes["Charpentes et tuiles"]
    Habiter --> Organisation["Cycles & Organisation fonctionnelle des maisons"]

    %% Sous-niveaux Histoire et Société
    Histoire --> Biegenwald["Biegenwald"]
    Histoire --> Pouvoirs["Pouvoirs et institutions"]
    Histoire --> Blochmont["Château du Blochmont"]
    Histoire --> Mariabrunn["Mariabrunn"]
    Histoire --> Cultures["Cultures et forêts"]
    Histoire --> Industries["Industries"]
    Histoire --> Demographie["Démographie"]
```

---

## 📋 Spécifications Détaillées des Sections et Pages

### 1. Accueil (`index.html`)
- **Rôle :** Page de garde, présentation générale du village de Lutter, accroche patrimoniale, actualités/mises en avant.
- **Composants :** Hero banner immersive, accès rapide aux rubriques phares, aperçu cartographique/visuel.

---

### 2. Visiter Lutter (`visiter.html`)
- **Rôle :** Guide pratique et circuits de découverte pour les visiteurs et randonneurs.
- **Contenu :** Parcours pédestres, plans/circuits fléchés, points d'intérêt majeurs et informations touristiques.

---

### 3. Le Bâti Ancien (`bati-ancien.html`)
- **Rôle :** Répertoire architectural des demeures historiques et édifices notables.
- **Fonctionnalité clé requise :** Système de filtrage dynamique (par période chronologique, type d'édifice ou rue).

#### 3.1. Maisons de 1535 à 1562 (Renaissance précoce / Première période)
- 7, rue de Kiffis
- 6, rue de Kiffis
- 17, rue de Kiffis
- 28, rue de Kiffis
- 12/14, rue de Kiffis
- 1, rue de Wolschwiller
- 42, rue de Kiffis
- 9, rue de Wolschwiller
- 1, rue de Kiffis
- Autres maisons / Éléments complémentaires

#### 3.2. Maisons de 1581 à 1632 (Seconde période / Avant guerre de Trente Ans)
- 1, rue de l'Église
- 3, rue de Wolschwiller
- 4, rue de la Scierie
- 7, rue de la Scierie
- 54, rue de Kiffis
- 11, rue de Kiffis

#### 3.3. Édifices Remarquables
- Église Saint-Léger
- École du village
- Hostellerie paysanne

#### 3.4. Maisons disparues
- Galerie photographique historique et fonds d'archives documentaires sur les bâtisses détruites ou transformées.

---

### 4. L’Art d’Habiter (`art-habiter.html`)
- **Rôle :** Analyse technique, ethnologique et architecturale des savoir-faire et des modes de vie traditionnels.
- **Sous-sections thématiques :**
  1. **Ouvrages de pierre :** Soubassements, maçonneries, linteaux millésimés, marques de tâcherons.
  2. **Ouvrages en bois :** Pans de bois, colombages, assemblages, poteaux corniers sculptés.
  3. **Charpentes et tuiles :** Techniques de toiture, tuiles "queue de castor" (Biberschwanz), structures de combles.
  4. **Cycles et organisation fonctionnelle des maisons :** Distribution intérieure (Stube, cuisine, grange, étable, cave), évolution des espaces au fil des saisons et générations.

---

### 5. Histoire et Société (`histoire-societe.html`)
- **Rôle :** Contexte historique, politique, économique et humain du village à travers les siècles.
- **Sous-sections thématiques :**
  1. **Biegenwald :** Histoire du ban, toponymie et seigneurie locale.
  2. **Pouvoirs et institutions :** Justice, administration communale, corporations et vie communautaire.
  3. **Château du Blochmont :** Histoire du château féodal, seigneurs et événements militaires.
  4. **Mariabrunn :** Sanctuaire / lieu-dit historique et dévotion locale.
  5. **Cultures et forêts :** Terroirs agricoles, exploitation forestière et droit d'usage des bois.
  6. **Industries & Métiers :** Moulins, scieries, artisanat traditionnel et essor proto-industriel.
  7. **Démographie :** Évolution de la population, généalogie villageoise et recensements historiques.

---

### 6. Environnement (`environnement.html`)
- **Rôle :** Cadre naturel, géologie du Jura alsacien, faune, flore et paysages préservés autour de Lutter.

---

### 7. Qui Sommes-Nous ? (`qui-sommes-nous.html`)
- **Rôle :** Présentation de l'association de sauvegarde du patrimoine, missions, équipe, contacts et adhésions.

---

## ⚙️ Directives d'implémentation pour les Agents IA
1. **Identifiants & Slugs :** Utiliser des slugs normalisés en minuscules sans accents pour les URL et ancres (ex. `#periode-1535-1562`, `#edifices-remarquables`, `#ouvrages-bois`).
2. **Filtrage Bâti Ancien :** Pour `bati-ancien.html`, prévoir des attributs de données HTML5 (ex. `data-period="1535-1562"`, `data-type="edifice"`, `data-street="kiffis"`) pour faciliter le tri par script JavaScript.
3. **Pied de page :** Les pages de réassurance (`nous-contacter.html`, liens externes vers le site communal ou partenaires) complètent cette arborescence conformément au footer défini dans [`TEMPLATE.md`](file:///c:/Users/user/Documents/Projet_site_LED/TEMPLATE.md).
