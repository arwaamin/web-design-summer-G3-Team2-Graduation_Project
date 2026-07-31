document.addEventListener('DOMContentLoaded', () => {
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  const productsContainer = document.getElementById('productsContainer');
  const viewButtons = document.querySelectorAll('.view-btn');
  const seeMoreBtn = document.getElementById('seeMoreBtn');

  let isExpanded = false;

  function updatePagination() {
    const visibleProducts = Array.from(document.querySelectorAll('.product-item')).filter(p => p.dataset.filtered !== 'false');
    const maxInitialItems = 12;

    if (isExpanded || visibleProducts.length <= maxInitialItems) {
      visibleProducts.forEach(p => p.classList.remove('is-hidden'));
      if (visibleProducts.length <= maxInitialItems) {
        if (seeMoreBtn) seeMoreBtn.style.display = 'none';
      } else {
        if (seeMoreBtn) {
          seeMoreBtn.style.display = 'inline-block';
          seeMoreBtn.textContent = 'Show less';
        }
      }
    } else {
      visibleProducts.forEach((p, index) => {
        if (index < maxInitialItems) {
          p.classList.remove('is-hidden');
        } else {
          p.classList.add('is-hidden');
        }
      });
      if (seeMoreBtn) {
        seeMoreBtn.style.display = 'inline-block';
        seeMoreBtn.textContent = 'Show more';
      }
    }
  }
  if (seeMoreBtn) {
    seeMoreBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      updatePagination();
    });
  }
  categoryFilter.addEventListener('change', (e) => {
    const selectedCategory = e.target.value;
    const products = document.querySelectorAll('.product-item');

    products.forEach(product => {
      const productCategory = product.getAttribute('data-category');
      if (selectedCategory === 'all' || productCategory === selectedCategory) {
        product.style.display = 'block';
        product.dataset.filtered = 'true';
      } else {
        product.style.display = 'none';
        product.dataset.filtered = 'false';
      }
    });

    isExpanded = false;
    updatePagination();
  });

  sortFilter.addEventListener('change', (e) => {
    const sortValue = e.target.value;
    const products = Array.from(document.querySelectorAll('.product-item'));

    if (sortValue === 'name-asc') {
      products.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
    } else if (sortValue === 'name-desc') {
      products.sort((a, b) => b.dataset.name.localeCompare(a.dataset.name));
    }

    products.forEach(product => productsContainer.appendChild(product));
    updatePagination();
  });

  viewButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      viewButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const viewType = btn.getAttribute('data-view');
      const productItems = document.querySelectorAll('.product-item');

      productsContainer.classList.remove('two-col-mode', 'one-col-mode');

      productItems.forEach(item => {
        item.className = 'product-item'; 

        if (viewType === 'grid-4') {
          item.classList.add('col-lg-3', 'col-md-6');
        } else if (viewType === 'grid-3') {
          item.classList.add('col-lg-4', 'col-md-6');
        } else if (viewType === 'grid-2') {
          productsContainer.classList.add('two-col-mode');
          item.classList.add('col-md-6');
        } else if (viewType === 'list') {
          productsContainer.classList.add('one-col-mode');
          item.classList.add('col-12');
        }
      });
      updatePagination();
    });
  });
  updatePagination();
});