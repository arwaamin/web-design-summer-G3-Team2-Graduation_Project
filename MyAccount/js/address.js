let addressData = {
  billing: {
    name: 'Sofia Havertz',
    phone: '(+1) 234 567 890',
    street: '345 Long Island',
    city: 'NewYork',
    country: 'United States'
  },
  shipping: {
    name: 'Sofia Havertz',
    phone: '(+1) 234 567 890',
    street: '345 Long Island',
    city: 'NewYork',
    country: 'United States'
  }
};

function renderAddressCards(){
  const billingBody = document.getElementById('billing-card-body');
  const shippingBody = document.getElementById('shipping-card-body');

  const cardHtml = (addr) => `
    <p>${addr.name}</p>
    <p>${addr.phone}</p>
    <p>${addr.street}, ${addr.city}, ${addr.country}</p>
  `;

  if(billingBody) billingBody.innerHTML = cardHtml(addressData.billing);
  if(shippingBody) shippingBody.innerHTML = cardHtml(addressData.shipping);
}

document.addEventListener('DOMContentLoaded', () => {
  renderAddressCards();

  const addressModalEl = document.getElementById('addressModal');
  const addressModal = new bootstrap.Modal(addressModalEl);
  const addressModalTitle = document.getElementById('addressModalTitle');
  const addressTypeInput = document.getElementById('addressType');
  const addrName = document.getElementById('addrName');
  const addrPhone = document.getElementById('addrPhone');
  const addrStreet = document.getElementById('addrStreet');
  const addrCity = document.getElementById('addrCity');
  const addrCountry = document.getElementById('addrCountry');
  const addressForm = document.getElementById('addressForm');

  document.querySelectorAll('.address-edit').forEach(btn => {
    btn.addEventListener('click', function(e){
      e.preventDefault();
      const type = this.dataset.type; // billing أو shipping
      const data = addressData[type];

      addressModalTitle.textContent = type === 'billing' ? 'Edit Billing Address' : 'Edit Shipping Address';
      addressTypeInput.value = type;
      addrName.value = data.name;
      addrPhone.value = data.phone;
      addrStreet.value = data.street;
      addrCity.value = data.city;
      addrCountry.value = data.country;
      addressForm.classList.remove('was-validated');

      addressModal.show();
    });
  });

  document.getElementById('addressSaveBtn').addEventListener('click', function(){
    if(!addressForm.checkValidity()){
      addressForm.classList.add('was-validated');
      return;
    }

    const type = addressTypeInput.value;
    addressData[type] = {
      name: addrName.value.trim(),
      phone: addrPhone.value.trim(),
      street: addrStreet.value.trim(),
      city: addrCity.value.trim(),
      country: addrCountry.value.trim()
    };

    renderAddressCards();
    addressModal.hide();
  });
});