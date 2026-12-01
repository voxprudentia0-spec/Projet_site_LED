/**
 * SITE PATRIMOINE DE LUTTER - Carte interactive du bâti ancien (Leaflet.js)
 * Affiche les 18 bâtiments géolocalisés par catégorie avec légende filtrable et vignettes photo .webp
 */

document.addEventListener('DOMContentLoaded', () => {
  const mapContainer = document.getElementById('bati-map');
  if (!mapContainer || typeof L === 'undefined') return;

  const CATEGORIES = {
    'maison-1': {
      label: 'Maisons de 1535 - 1562',
      shortLabel: '1535 – 1562',
      iconType: 'house'
    },
    'maison-2': {
      label: 'Maisons de 1581 - 1632',
      shortLabel: '1581 – 1632',
      iconType: 'house'
    },
    'edifice': {
      label: 'Édifices remarquables',
      shortLabel: 'Édifice remarquable',
      iconType: 'edifice'
    }
  };

  const BUILDINGS_DATA = [
    // Catégorie 1 : Maisons de 1535 - 1562 (9 bâtiments)
    {
      category: 'maison-1',
      title: '1 Rue de Kiffis',
      lat: 47.466487,
      lng: 7.380761,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-1-facade-sud - Copie.webp',
      meta: 'Façade sud'
    },
    {
      category: 'maison-1',
      title: '7 Rue de Kiffis',
      lat: 47.46605,
      lng: 7.38057,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-7-facade-nord-ouest copie - Copie.webp',
      meta: 'Façade nord-ouest'
    },
    {
      category: 'maison-1',
      title: '6 Rue de Kiffis',
      lat: 47.46646,
      lng: 7.38046,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-6-facade-sud-est - Copie.webp',
      meta: 'Façade sud-est'
    },
    {
      category: 'maison-1',
      title: '17 Rue de Kiffis',
      lat: 47.46529,
      lng: 7.38045,
      image: 'Images/Image_Bati_ancien/grid_maison_1.webp',
      meta: 'Maison de la période 1535 – 1562'
    },
    {
      category: 'maison-1',
      title: '32 Rue de Kiffis',
      lat: 47.465097,
      lng: 7.379842,
      image: 'Images/Image_Bati_ancien/grid_maison_1.webp',
      meta: 'Maison de la période 1535 – 1562'
    },
    {
      category: 'maison-1',
      title: '14 Rue de Kiffis',
      lat: 47.46607,
      lng: 7.38032,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-12-14-facade-est - Copie.webp',
      meta: 'Façade est (12-14 Rue de Kiffis)'
    },
    {
      category: 'maison-1',
      title: '1 Rue de Wolschwiller',
      lat: 47.46668,
      lng: 7.38096,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-wolschwiller-1-pignon-sud-facade-ouest - Copie.webp',
      meta: 'Pignon sud & façade ouest'
    },
    {
      category: 'maison-1',
      title: '42 Rue de Kiffis',
      lat: 47.46463,
      lng: 7.37945,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-42-pignon-est-facade-sud - Copie.webp',
      meta: 'Pignon est & façade sud'
    },
    {
      category: 'maison-1',
      title: '9 Rue de Wolschwiller',
      lat: 47.46637,
      lng: 7.38196,
      image: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue- wolschwiller-9-facade-sud-ouest - Copie.webp',
      meta: 'Façade sud-ouest'
    },

    // Catégorie 2 : Maisons de 1581 - 1632 (8 bâtiments)
    {
      category: 'maison-2',
      title: "3 Rue de l'Eglise",
      lat: 47.46747,
      lng: 7.38132,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-eglise-1-3-pignon-su - Copie.webp',
      meta: "Pignon sud (1-3 Rue de l'Église)"
    },
    {
      category: 'maison-2',
      title: '3 Rue de Wolschwiller',
      lat: 47.46667,
      lng: 7.38142,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-wolschwiller-3-pignon-sud - Copie.webp',
      meta: 'Pignon sud'
    },
    {
      category: 'maison-2',
      title: '25 Rue de Kiffis',
      lat: 47.46477,
      lng: 7.37996,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-kiffis-25-nord-ouest - Copie.webp',
      meta: 'Façade nord-ouest'
    },
    {
      category: 'maison-2',
      title: '4 Rue de la Scierie',
      lat: 47.46593,
      lng: 7.38133,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-scierie-4-facade-sud - Copie.webp',
      meta: 'Façade sud'
    },
    {
      category: 'maison-2',
      title: '7 Rue de la Scierie',
      lat: 47.465341,
      lng: 7.381297,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/P7160326 copie 4 - Copie.webp',
      meta: 'Façade sur cour'
    },
    {
      category: 'maison-2',
      title: '54 Rue de Kiffis',
      lat: 47.4637,
      lng: 7.3788,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-kiffis-54-facade-sud-ouest - Copie.webp',
      meta: 'Façade sud-ouest'
    },
    {
      category: 'maison-2',
      title: '11 Rue de Kiffis',
      lat: 47.46577,
      lng: 7.38041,
      image: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-kiffis-11-facade-ouest - Copie.webp',
      meta: 'Façade ouest'
    },
    {
      category: 'maison-2',
      title: "7 Rue d'Oltingue",
      lat: 47.46722,
      lng: 7.38091,
      image: 'Images/Image_Bati_ancien/grid_maison_2.webp',
      meta: 'Maison de la période 1581 – 1632'
    },

    // Catégorie 3 : Édifices remarquables (1 bâtiment)
    {
      category: 'edifice',
      title: "5 Rue de l'Eglise",
      lat: 47.46731,
      lng: 7.38160,
      image: 'Images/Image_Bati_ancien/Grid_edifice/lutter-eglise-nord-est - Copie.webp',
      meta: 'Église Saint-Léger — Vue nord-est'
    }
  ];

  // Initialisation de la carte centrée sur Lutter (68480)
  const map = L.map(mapContainer, {
    center: [47.4660, 7.3805],
    zoom: 17,
    minZoom: 14,
    maxZoom: 19,
    scrollWheelZoom: true,
    zoomControl: true
  });

  // Fond de carte OpenStreetMap (libre, sans clé API)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    subdomains: 'abc',
    maxZoom: 20
  }).addTo(map);

  const createMarkerIcon = (categoryKey) => {
    const cat = CATEGORIES[categoryKey];
    const svgIcon =
      cat && cat.iconType === 'edifice'
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v4M10 4h4M6 21V11l6-4 6 4v10M9 21v-5h6v5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-5.5h5V20"/></svg>';

    return L.divIcon({
      className: 'bati-leaflet-divicon',
      html: `<div class="bati-marker-pin bati-marker-${categoryKey}">${svgIcon}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 34],
      popupAnchor: [0, -34]
    });
  };

  const createPopupElement = (building) => {
    const cat = CATEGORIES[building.category];

    const card = document.createElement('div');
    card.className = 'bati-popup-card';

    const media = document.createElement('div');
    media.className = 'bati-popup-media';

    const img = document.createElement('img');
    img.src = encodeURI(building.image);
    img.alt = `${building.title} — ${cat ? cat.label : ''}`;
    img.className = 'bati-popup-img';
    img.loading = 'lazy';

    media.appendChild(img);

    const body = document.createElement('div');
    body.className = 'bati-popup-body';

    const badge = document.createElement('span');
    badge.className = `bati-popup-badge bati-popup-badge-${building.category}`;
    badge.textContent = cat ? cat.label : building.category;

    const title = document.createElement('h4');
    title.className = 'bati-popup-title';
    title.textContent = building.title;

    body.append(badge, title);

    if (building.meta) {
      const meta = document.createElement('p');
      meta.className = 'bati-popup-meta';
      meta.textContent = building.meta;
      body.appendChild(meta);
    }

    card.append(media, body);
    return card;
  };

  // Groupes de couches par catégorie
  const layerGroups = {
    'maison-1': L.layerGroup().addTo(map),
    'maison-2': L.layerGroup().addTo(map),
    'edifice': L.layerGroup().addTo(map)
  };

  BUILDINGS_DATA.forEach((building) => {
    const group = layerGroups[building.category];
    if (!group) return;

    const marker = L.marker([building.lat, building.lng], {
      icon: createMarkerIcon(building.category),
      title: building.title,
      alt: building.title
    });

    marker.bindPopup(() => createPopupElement(building), {
      className: 'bati-leaflet-popup',
      maxWidth: 280,
      minWidth: 250,
      autoPanPadding: [24, 24]
    });

    marker.addTo(group);
  });

  // Empêcher la propagation des clics depuis la légende vers la carte
  const legendBox = document.querySelector('.bati-map-legend');
  if (legendBox && L.DomEvent) {
    L.DomEvent.disableClickPropagation(legendBox);
    L.DomEvent.disableScrollPropagation(legendBox);
  }

  const counterEl = document.getElementById('bati-map-counter');
  const legendToggles = Array.from(document.querySelectorAll('.bati-legend-toggle'));

  const updateCounter = () => {
    if (!counterEl) return;
    const visibleCount = BUILDINGS_DATA.filter((item) =>
      map.hasLayer(layerGroups[item.category])
    ).length;
    counterEl.textContent =
      visibleCount === 0
        ? 'Aucun bâtiment affiché'
        : `${visibleCount} ${visibleCount > 1 ? 'bâtiments affichés' : 'bâtiment affiché'}`;
  };

  legendToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const categoryKey = btn.dataset.mapCategory;
      const group = layerGroups[categoryKey];
      if (!group) return;

      const isCurrentlyActive = btn.getAttribute('aria-pressed') === 'true';
      const nextActive = !isCurrentlyActive;

      btn.setAttribute('aria-pressed', String(nextActive));
      btn.classList.toggle('is-active', nextActive);

      if (nextActive) {
        map.addLayer(group);
      } else {
        map.removeLayer(group);
      }

      updateCounter();
    });
  });

  updateCounter();
});
