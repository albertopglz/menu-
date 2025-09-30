document.addEventListener("DOMContentLoaded", () => {
    const pizzas = [
        {
            nombre: "Peperoni",
            ingredientes: "Queso, salsa, peperoni",
            precio: "200 MXN",
            imagen: "peperoni.jpg"
        },
        {
            nombre: "Hawaiana",
            ingredientes: "Queso, jamón, piña",
            precio: "210 MXN",
            imagen: "hawaiana.jpg"
        },
        {
            nombre: "Carnes Frías",
            ingredientes: "Queso, jamón, salami, pepperoni",
            precio: "220 MXN",
            imagen: "carnes_frias.jpg"
        },
        {
            nombre: "Mexicana",
            ingredientes: "Queso, chorizo, jalapeños, cebolla",
            precio: "215 MXN",
            imagen: "mexicana.jpg"
        },
        {
            nombre: "Italiana",
            ingredientes: "Queso, tomate, albahaca, aceitunas",
            precio: "210 MXN",
            imagen: "italiana.jpg"
        }
    ];

    const menu = document.getElementById("menu");
    pizzas.forEach(pizza => {
        const card = document.createElement("div");
        card.classList.add("pizza");
        card.innerHTML = `
            <img src="${pizza.imagen}" alt="Pizza ${pizza.nombre}">
            <div class="pizza-content">
                <h2>${pizza.nombre}</h2>
                <p>${pizza.ingredientes}</p>
                <p class="price">${pizza.precio}</p>
            </div>
        `;
        menu.appendChild(card);
    });
});
