let wishlistData = [
  {
    id: 1,
    name: 'Tray Table',
    color: 'Black',
    price: '$19.19',
    image: 'https://www.ikea.com/eg/en/images/products/gladom-tray-table-dark-grey-green__1344608_pe949915_s5.jpg?f=s'
  },
  {
    id: 2,
    name: 'Sofa',
    color: 'Beige',
    price: '$345',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200'
  },
  {
    id: 3,
    name: 'Bamboo Basket',
    color: 'Beige',
    price: '$8.80',
    image: 'https://www.irafurniture.com/cdn/shop/files/20250703_2317_WickerBasketDisplay_remix_01jz8pb0anf5vasjjz0qjvww8e.jpg?v=1755246986'
  },
  {
    id: 4,
    name: 'Pillow',
    color: 'Beige',
    price: '$8.80',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=200'
  }
];

function renderWishlistTable(){
  const tbody = document.getElementById('wishlist-table-body');
  const emptyMsg = document.getElementById('wishlist-empty');
  if(!tbody) return;

  if(wishlistData.length === 0){
    tbody.innerHTML = '';
    if(emptyMsg) emptyMsg.classList.remove('d-none');
    return;
  }

  if(emptyMsg) emptyMsg.classList.add('d-none');

  tbody.innerHTML = wishlistData.map(item => `
    <tr data-id="${item.id}">
      <td class="wishlist-remove-cell">
        <button type="button" class="wishlist-remove" data-id="${item.id}" aria-label="Remove">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </td>
      <td>
        <div class="wishlist-product">
          <div class="wishlist-thumb">
            ${item.image
              ? `<img src="${item.image}" alt="${item.name}">`
              : `<i class="fa-solid fa-image"></i>`}
          </div>
          <div>
            <div class="wishlist-name">${item.name}</div>
            <div class="wishlist-color">Color: ${item.color}</div>
          </div>
        </div>
      </td>
      <td>${item.price}</td>
      <td>
        <button type="button" class="btn-add-cart" data-id="${item.id}">Add to cart</button>
      </td>
    </tr>
  `).join('');

  // زرار الحذف (X)
  tbody.querySelectorAll('.wishlist-remove').forEach(btn => {
    btn.addEventListener('click', function(){
      const id = Number(this.dataset.id);
      wishlistData = wishlistData.filter(item => item.id !== id);
      renderWishlistTable();
    });
  });

  // زرار Add to cart (مؤقتاً بس بيأكد الإضافة؛ هيتربط بصفحة الكارت الحقيقية بعدين)
  tbody.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', function(){
      const id = Number(this.dataset.id);
      const item = wishlistData.find(i => i.id === id);
      if(item){
        this.textContent = 'Added to cart';
        this.disabled = true;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', renderWishlistTable);