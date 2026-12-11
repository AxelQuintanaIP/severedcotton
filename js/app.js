// Severed Cotton — render del catálogo desde js/data.js
(function () {
  "use strict";

  const grid = document.getElementById("grid");
  const fmt = (n) => "$" + n.toLocaleString("es-AR", { minimumFractionDigits: 0 });

  function badges(p) {
    let out = "";
    if (p.stock === "sin-stock") out += `<span class="badge badge-gone">Agotada</span>`;
    if (p.stock === "preventa") out += `<span class="badge">Preventa</span>`;
    if (p.tag) out += `<span class="badge badge-tag">${p.tag}</span>`;
    return out;
  }

  function priceHtml(p) {
    const old = p.oldPrice ? `<span class="prenda-old">${fmt(p.oldPrice)}</span>` : "";
    return `
      <p class="prenda-price">${old}${fmt(p.price)}</p>
      <span class="prenda-transfer">${fmt(p.priceTransfer)} con transferencia o efectivo</span>`;
  }

  function measuresHtml(p) {
    if (!p.measures) return "";
    return p.measures
      .map(
        (m) => `
        <h4>${m.label}</h4>
        <table>
          <thead><tr><th>Talle</th><th>Ancho</th><th>Largo</th>${m.rows.some((r) => r.nota) ? "<th>Nota</th>" : ""}</tr></thead>
          <tbody>
            ${m.rows
              .map(
                (r) =>
                  `<tr><td>${r.talle}</td><td>${r.ancho} cm</td><td>${r.largo} cm</td>${
                    m.rows.some((x) => x.nota) ? `<td>${r.nota || "—"}</td>` : ""
                  }</tr>`
              )
              .join("")}
          </tbody>
        </table>`
      )
      .join("");
  }

  function cardHtml(p) {
    const closed = p.stock === "sin-stock";
    return `
    <details class="prenda" data-category="${p.category}">
      <summary>
        <div class="prenda-img-wrap">
          ${badges(p)}
          <img src="${p.images[0]}" alt="${p.title}" loading="lazy">
        </div>
        <div class="prenda-head">
          <h3 class="prenda-title">${p.title}</h3>
          ${priceHtml(p)}
        </div>
      </summary>
      <div class="ficha">
        <h4>La prenda</h4>
        <ul>${p.description.map((d) => `<li>${d}</li>`).join("")}</ul>
        ${measuresHtml(p)}
        <h4>Talles</h4>
        <p>${p.sizes}</p>
        <h4>Para tener en cuenta</h4>
        <ul>${p.notes.map((n) => `<li>${n}</li>`).join("")}</ul>
        ${
          closed
            ? `<span class="ficha-cta cta-gone">Agotada — sin stock</span>`
            : `<a class="ficha-cta" href="${p.tienda}" target="_blank" rel="noopener">Comprar en la tienda ↗</a>`
        }
      </div>
    </details>`;
  }

  grid.innerHTML = PRODUCTS.map(cardHtml).join("");

  // Filtros
  document.getElementById("filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".prenda").forEach((card) => {
      const show = f === "todas" || card.dataset.category === f;
      card.style.display = show ? "" : "none";
    });
  });
})();
