function renderProducts(list, target) {
  target.innerHTML = "";

  list.forEach(p => {
    target.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h3>${p.title}</h3>
        <p>${p.category}</p>
        <strong>${p.price} €</strong>
        <a href="product.html?id=${p.id}">Details</a>
      </div>
    `;
  });
}

// STARTSEITE
if (document.getElementById("preview")) {
  renderProducts(products.slice(0, 4), document.getElementById("preview"));
}

// PRODUKTE
if (document.getElementById("grid")) {
  const grid = document.getElementById("grid");
  const search = document.getElementById("search");
  const filter = document.getElementById("filter");

  function update() {
    let result = products;

    if (filter.value !== "all") {
      result = result.filter(p => p.category === filter.value);
    }

    if (search.value) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.value.toLowerCase())
      );
    }

    renderProducts(result, grid);
  }

  search.addEventListener("input", update);
  filter.addEventListener("change", update);

  update();
}