let ordersData = [
  { id: '#3456_768', date: 'October 17, 2023', status: 'Delivered', price: '$1234.00' },
  { id: '#3456_980', date: 'October 11, 2023', status: 'Delivered', price: '$345.00' },
  { id: '#3456_120', date: 'August 24, 2023', status: 'Delivered', price: '$2345.00' },
  { id: '#3456_030', date: 'August 12, 2023', status: 'Delivered', price: '$845.00' }
];
function renderOrdersTable() {

  const tbody = document.getElementById('orders-table-body');
  const emptyMsg = document.getElementById('orders-empty');

  if (!tbody) return;

  if (ordersData.length === 0) {
    tbody.innerHTML = '';
    emptyMsg?.classList.remove('d-none');
    return;
  }

  emptyMsg?.classList.add('d-none');

  // Desktop
  if (window.innerWidth >= 768) {

    tbody.innerHTML = ordersData.map(order => `
      <tr>
        <td>${order.id}</td>
        <td>${order.date}</td>
        <td><span class="order-status">${order.status}</span></td>
        <td>${order.price}</td>
      </tr>
    `).join('');

  }

  // Mobile
  else {

    tbody.innerHTML = ordersData.map(order => `
      <tr class="mobile-order">
        <td colspan="4">

          <div class="order-item">
            <div><span>Number ID</span><strong>${order.id}</strong></div>
            <div><span>Dates</span><strong>${order.date}</strong></div>
            <div><span>Status</span><strong>${order.status}</strong></div>
            <div><span>Price</span><strong>${order.price}</strong></div>
          </div>

        </td>
      </tr>
    `).join('');

  }

}

window.addEventListener("resize", renderOrdersTable);
document.addEventListener('DOMContentLoaded', renderOrdersTable);