const showdata = () => {
  fetch('https://openapi.programming-hero.com/api/plants')
    .then(res => res.json())
    .then(data => {
      displaydata(data.plants);
    })
}
const category = () => {
  fetch('https://openapi.programming-hero.com/api/categories').then(res => res.json())
    .then(category => {
      displaycategory(category.categories);

    })
}
function displaycategory(categories) {
  const categrydiv = document.getElementById('category');
  for (const category of categories) {
    const h2 = document.createElement('h2');
    const newdiv = document.createElement('div');
    newdiv.innerHTML = `
    <h2 id='categoryh2'>${category.category_name}</h2>
    `
    categrydiv.appendChild(newdiv);

  }
}
category();
function displaydata(kiso) {
  const divtag = document.getElementById('divtag');


  for (const user of kiso) {
    const div = document.createElement('div');
    const innerdiv = document.createElement('div');
    innerdiv.className = "pricebox";
    div.innerHTML = `
    <img src="${user.image}" alt="${user.name}"/> 
    <p>${user.id}</p>
    <h1>${user.name}</h1>
    <h2 style="font-size:16px;width="100px"height="100px">${user.description}</h2>

<div class="pricebox">
<h3>Fruit data</h3>
<h4>${user.price}</h4>
</div>

  <button class="cart-btn" data-id="${user.id}" data-name="${user.name}" data-price="${user.price}">Add to cart</button>

`
    divtag.appendChild(div)

  }
}


document.getElementById('divtag').addEventListener('click', function (e) {
  if (e.target.classList.contains('cart-btn')) {
    const id = e.target.dataset.id;
    const name = e.target.dataset.name;
    const price = e.target.dataset.price;

    Forbuy(id, name, price);
  }
});
function Forbuy(id, name, price) {
  console.log(`${id} ${name} ${price}`);
  const cartinfo = document.getElementById('cart-info');
  cartinfo.innerHTML += `
 
  <h2>${id}</h2>
  <h1>${name}</h1>
  <p>${price}</p>`
}



showdata();

