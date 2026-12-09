
fetch("../data/shop.json")
  .then(response => response.json())
  .then(data => {
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="character-card d-flex flex-column m-1 p-1 border bg-body">
          <img src="${product.img}" alt="${product.title}">
          <h6 class="card-subtitle">${product.title}</h6>
          <p class="card-text">${product.description}. Цена ${product.price} р.</p>
          <input type="hidden" name="vendor_code" value="${product.vendor_code}">
          <p class="card-text">Заказать
            <input class="w-25" type="number" name="amount" value="0" min="0">
          </p>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог мерча:", error));