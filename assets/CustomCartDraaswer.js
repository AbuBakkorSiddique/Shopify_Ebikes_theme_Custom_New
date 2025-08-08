// Handle Add to Cart
document.querySelectorAll('form[action$="/cart/add"]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // ✅ Fix spelling

    // Add to Cart via AJAX
    await fetch('/cart/add.js', {
      method: 'POST',
      body: new FormData(form),
      headers: {
        'X-Requested-With': 'XMLHttpRequest'
      }
    });

    // Fetch Cart Data (optional, for updating cart)
    // const cart = await (await fetch('/cart.js')).json();

    // Show Cart Drawer
    const drawer = document.querySelector('.MyCartDrawer');
    drawer.classList.add('fixed');
    drawer.classList.remove('hidden');
  });
});

// Handle Close Drawer
document.querySelectorAll('.closeCartDrawer').forEach((el) => {
  el.addEventListener('click', () => {
    const drawer = document.querySelector('.MyCartDrawer');
    drawer.classList.remove('fixed');
    drawer.classList.add('hidden');
  });
});


const HrefClick=document.querySelectorAll('.CartYo').forEach(aa=>{
aa.addEventListener('click',(e)=>{
e.preventDefault() ;
    const drawer = document.querySelector('.MyCartDrawer');
    drawer.classList.add('fixed');
    drawer.classList.remove('hidden');

})



})