/**
 * SITE PATRIMOINE DE LUTTER - Catalogue interactif du bâti ancien
 * Gestion des filtres par catégorie et du panneau accordéon / tiroir
 */

document.addEventListener('DOMContentLoaded', () => {
  const CATALOGUE_DATA = {
    'maison-1': {
      title: 'Première période (1535 – 1562)',
      hash: '#periode-1535-1562',
      items: [
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-1-facade-sud - Copie.webp',
          title: '1, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade sud'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-6-facade-sud-est - Copie.webp',
          title: '6, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade sud-est'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-7-facade-nord-ouest copie - Copie.webp',
          title: '7, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade nord-ouest'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-12-14-facade-est - Copie.webp',
          title: '12-14, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade est'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-28-facade-est - Copie.webp',
          title: '28, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade est'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-33-facade-sud-pignon-ouest - Copie.webp',
          title: '33, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade sud & pignon ouest'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-kiffis-42-pignon-est-facade-sud - Copie.webp',
          title: '42, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Pignon est & façade sud'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue-wolschwiller-1-pignon-sud-facade-ouest - Copie.webp',
          title: '1, rue de Wolschwiller',
          badge: 'Rue de Wolschwiller',
          meta: 'Pignon sud & façade ouest'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_1/lutter-maison-rue- wolschwiller-9-facade-sud-ouest - Copie.webp',
          title: '9, rue de Wolschwiller',
          badge: 'Rue de Wolschwiller',
          meta: 'Façade sud-ouest'
        }
      ]
    },
    'maison-2': {
      title: 'Seconde période (1581 – 1632)',
      hash: '#periode-1581-1632',
      items: [
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-eglise-1-3-pignon-su - Copie.webp',
          title: "1-3, rue de l'Église",
          badge: "Rue de l'Église",
          meta: 'Pignon sud'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-kiffis-11-facade-ouest - Copie.webp',
          title: '11, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade ouest'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-kiffis-25-nord-ouest - Copie.webp',
          title: '25, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade nord-ouest'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-kiffis-54-facade-sud-ouest - Copie.webp',
          title: '54, rue de Kiffis',
          badge: 'Rue de Kiffis',
          meta: 'Façade sud-ouest'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-scierie-4-facade-sud - Copie.webp',
          title: '4, rue de la Scierie',
          badge: 'Rue de la Scierie',
          meta: 'Façade sud'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/P7160326 copie 4 - Copie.webp',
          title: '7, rue de la Scierie',
          badge: 'Rue de la Scierie',
          meta: 'Façade sur cour'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-wolschwiller-3-pignon-sud - Copie.webp',
          title: '3, rue de Wolschwiller',
          badge: 'Rue de Wolschwiller',
          meta: 'Pignon sud'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_maison_2/lutter-maison-rue-wolschwiller-11-facade-sud - Copie.webp',
          title: '11, rue de Wolschwiller',
          badge: 'Rue de Wolschwiller',
          meta: 'Façade sud'
        }
      ]
    },
    'edifice': {
      title: 'Édifices remarquables',
      hash: '#edifices-remarquables',
      items: [
        {
          file: 'Images/Image_Bati_ancien/Grid_edifice/lutter-eglise-nord-est - Copie.webp',
          title: 'Église Saint-Léger',
          badge: 'Édifice religieux',
          meta: 'Vue nord-est'
        },
        {
          file: 'Images/Image_Bati_ancien/Grid_edifice/lutter-photo-ecole-02 - Copie.webp',
          title: 'École du village',
          badge: 'Édifice communal',
          meta: 'Bâtiment scolaire historique'
        }
      ]
    },
    'disparu': {
      title: 'Maisons disparues',
      hash: '#maisons-disparues',
      items: []
    }
  };

  const filterButtons = Array.from(document.querySelectorAll('.bati-filter-card'));
  const drawer = document.getElementById('bati-drawer');
  const drawerTitle = document.getElementById('bati-drawer-title');
  const drawerCount = document.getElementById('bati-drawer-count');
  const resultsGrid = document.getElementById('bati-results-grid');
  const closeButton = document.getElementById('bati-drawer-close');

  if (!filterButtons.length || !drawer || !resultsGrid) return;

  let activeCategory = null;
  let closeTimer = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const createHouseCard = (item) => {
    const article = document.createElement('article');
    article.className = 'bati-house-card';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'topic-image-wrap';

    const img = document.createElement('img');
    img.src = encodeURI(item.file);
    img.alt = `${item.title} — ${item.meta}`;
    img.className = 'topic-image';
    img.loading = 'lazy';
    img.width = 800;
    img.height = 600;

    const overlay = document.createElement('div');
    overlay.className = 'topic-image-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const badge = document.createElement('span');
    badge.className = 'topic-card-badge';
    badge.textContent = item.badge;

    imageWrap.append(img, overlay, badge);

    const body = document.createElement('div');
    body.className = 'topic-body';

    const title = document.createElement('h4');
    title.className = 'topic-title';
    title.textContent = item.title;

    const meta = document.createElement('p');
    meta.className = 'bati-house-meta';
    meta.textContent = item.meta;

    body.append(title, meta);
    article.append(imageWrap, body);
    return article;
  };

  const createEmptyState = () => {
    const wrapper = document.createElement('div');
    wrapper.className = 'bati-empty-state';

    const svgNS = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(svgNS, 'svg');
    icon.setAttribute('class', 'bati-empty-icon');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '1.75');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.setAttribute('aria-hidden', 'true');

    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', '3');
    rect.setAttribute('y', '4');
    rect.setAttribute('width', '18');
    rect.setAttribute('height', '16');
    rect.setAttribute('rx', '2');

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M3 15l5-5 4 4 3-3 6 6');

    icon.append(rect, path);

    const title = document.createElement('p');
    title.className = 'bati-empty-title';
    title.textContent = 'Aucune photographie disponible pour le moment';

    const desc = document.createElement('p');
    desc.className = 'bati-empty-desc';
    desc.textContent = 'Le fonds documentaire des maisons disparues est actuellement en cours de numérisation et sera ajouté prochainement.';

    wrapper.append(icon, title, desc);
    return wrapper;
  };

  const syncButtons = (selectedCategory) => {
    filterButtons.forEach((btn) => {
      const isSelected = btn.dataset.category === selectedCategory;
      btn.setAttribute('aria-expanded', String(isSelected));
      const label = btn.querySelector('.bati-action-label');
      if (label) {
        label.textContent = isSelected ? 'Masquer' : 'Afficher';
      }
    });
  };

  const renderCategory = (categoryKey) => {
    const category = CATALOGUE_DATA[categoryKey];
    if (!category) return;

    drawerTitle.textContent = category.title;
    const count = category.items.length;
    drawerCount.textContent =
      count === 0
        ? 'Archives en préparation'
        : `${count} ${count > 1 ? 'bâtiments recensés' : 'bâtiment recensé'}`;

    resultsGrid.replaceChildren();
    if (count === 0) {
      resultsGrid.appendChild(createEmptyState());
    } else {
      const fragment = document.createDocumentFragment();
      category.items.forEach((item) => {
        fragment.appendChild(createHouseCard(item));
      });
      resultsGrid.appendChild(fragment);
    }
  };

  const openCategory = (categoryKey, { shouldScroll = true } = {}) => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }

    activeCategory = categoryKey;
    renderCategory(categoryKey);
    syncButtons(categoryKey);

    drawer.hidden = false;
    drawer.inert = false;

    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
    });

    if (shouldScroll) {
      const behavior = reducedMotion.matches ? 'auto' : 'smooth';
      drawer.scrollIntoView({ behavior, block: 'nearest' });
    }
  };

  const closeDrawer = ({ restoreFocus = false } = {}) => {
    const previousButton = activeCategory
      ? filterButtons.find((btn) => btn.dataset.category === activeCategory)
      : null;

    activeCategory = null;
    syncButtons(null);
    drawer.inert = true;
    drawer.classList.remove('is-open');

    if (restoreFocus && previousButton) {
      previousButton.focus();
    }

    if (reducedMotion.matches) {
      drawer.hidden = true;
      return;
    }

    closeTimer = setTimeout(() => {
      if (!activeCategory) {
        drawer.hidden = true;
      }
    }, 380);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const categoryKey = btn.dataset.category;
      if (activeCategory === categoryKey) {
        closeDrawer();
      } else {
        openCategory(categoryKey);
      }
    });
  });

  if (closeButton) {
    closeButton.addEventListener('click', () => {
      closeDrawer({ restoreFocus: true });
    });
  }

  drawer.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeCategory) {
      closeDrawer({ restoreFocus: true });
    }
  });

  // Ouverture directe si l'URL contient une ancre de catégorie (ORGANIGRAMME.md)
  const initialHash = window.location.hash;
  if (initialHash) {
    const matchedKey = Object.keys(CATALOGUE_DATA).find(
      (key) => CATALOGUE_DATA[key].hash === initialHash
    );
    if (matchedKey) {
      openCategory(matchedKey, { shouldScroll: true });
    }
  }
});
