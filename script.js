const sheetUrl = "https://docs.google.com/spreadsheets/d/e/2PACX-1vR2MFaFqQEML3O2QjG5mu2_P9cAeunx05qVVJTo03CypnCNLAYQaALfauAGe9qwj50MYyvsCUGKCuwn/pub?output=csv";
const whatsappNumber = "6394929190";

async function loadProducts() {
    const response = await fetch(sheetUrl);
    const data = await response.text();

    const rows = data.split("\n").map(r => r.split(","));
    const headers = rows.shift();

    const products = rows.map(row => {
        let p = {};
        headers.forEach((h, i) => p[h.trim()] = row[i] ? row[i].trim() : "");
        return p;
    });

    const categories = {};
    products.forEach(p => {
        if (!categories[p.category]) categories[p.category] = [];
        categories[p.category].push(p);
    });

    const container = document.getElementById("product-container");
    container.innerHTML = "";

    for (const cat in categories) {
        container.innerHTML += `<h2>${cat}</h2><div class="product-grid" id="cat-${cat}"></div>`;
        const grid = document.getElementById(`cat-${cat}`);

        categories[cat].forEach(p => {
            const image = p.image;
            const name = p.name;
            const price = p.price;
            const desc = p.description;

            const waLink = `https://wa.me/${whatsappNumber}?text=Hello%20SL%20Communication,%20I%20want%20to%20order:%0AProduct:%20${encodeURIComponent(name)}%0APrice:%20₹${encodeURIComponent(price)}%0AImage:%20${encodeURIComponent(image)}`;

            grid.innerHTML += `
                <div class="product-card">
                    <img src="${image}">
                    <h3>${name}</h3>
                    <p><b>₹${price}</b></p>
                    <p>${desc}</p>
                    <a class="whatsapp-btn" href="${waLink}" target="_blank">Order on WhatsApp</a>
                </div>
            `;
        });
    }
}
