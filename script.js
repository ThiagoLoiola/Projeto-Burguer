const list = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonmapAll = document.querySelector(".map-all");
const buttonsomALL = document.querySelector(".som-all");
const buttonfilterAll = document.querySelector(".filter-all");
let mylist = "";

function formatCurrency(value) {
  const newValue = value.toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL",
  });
  
  return newValue

}


function showAll(productsArray) {
  mylist = "";

  productsArray.forEach((product) => {
    mylist += `
  
    <li >
        <img src= ${product.src}>
        <p>${product.name}</p>
        <p class="item-price">${formatCurrency(product.price)}</p>
      </li>
  `;
  });

  list.innerHTML = mylist;
}

function mapAllItens() {
  const newPrice = menuOptions.map((product) => ({
    ...product,
    price: product.price * 0.9,
  }));

  showAll(newPrice);
}

function somaItens() {
  const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0);

  list.innerHTML = `
      <li>
      <p>O valor total dos produtos é ${formatCurrency(totalValue)}</p>
      </li>
  
  `;
}

function filterAllitens() {
  const filterjustvegan = menuOptions.filter((product) => product.vegan);

  showAll(filterjustvegan);
}

buttonShowAll.addEventListener("click", () => showAll(menuOptions));
buttonmapAll.addEventListener("click", mapAllItens);
buttonsomALL.addEventListener("click", somaItens);
buttonfilterAll.addEventListener("click", filterAllitens);
