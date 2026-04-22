const form = document.getElementById("formGestante");
const lista = document.getElementById("lista");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputs = form.querySelectorAll("input, textarea");

  const nome = inputs[0].value;
  const idade = inputs[1].value;
  const semanas = inputs[2].value;
  const meds = inputs[3].value;

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${nome}</h3>
    <p>Idade: ${idade}</p>
    <p>Semanas: ${semanas}</p>
    <p>Medicamentos: ${meds}</p>
  `;

  lista.appendChild(card);

  form.reset();
});