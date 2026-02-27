const animals = [
  {
    nome: "Simba",
    especie: "Cão",
    idade: "Jovem",
    porte: "Médio",
    local: "Bairro Azul",
    vacinas: "Completas",
    historia: "Encontrado na rua, muito brincalhão e dócil com crianças.",
    imagem:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80",
  },
  {
    nome: "Luna",
    especie: "Gato",
    idade: "Adulto",
    porte: "Pequeno",
    local: "Centro",
    vacinas: "Completas",
    historia: "Calma e carinhosa, adapta-se bem a apartamentos.",
    imagem:
      "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=900&q=80",
  },
  {
    nome: "Bolt",
    especie: "Cão",
    idade: "Adulto",
    porte: "Grande",
    local: "Nova Vida",
    vacinas: "Em dia",
    historia: "Adora caminhar e correr; precisa de espaço para brincar.",
    imagem:
      "https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    nome: "Mia",
    especie: "Gato",
    idade: "Jovem",
    porte: "Pequeno",
    local: "Jardins",
    vacinas: "Completas",
    historia: "Muito curiosa e sociável; ideal para famílias tranquilas.",
    imagem:
      "https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=900&q=80",
  },
  {
    nome: "Nina",
    especie: "Cão",
    idade: "Jovem",
    porte: "Pequeno",
    local: "Vila Sol",
    vacinas: "Completas",
    historia: "Resgatada recentemente, já treinada para viver em casa.",
    imagem:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80",
  },
  {
    nome: "Tico",
    especie: "Gato",
    idade: "Adulto",
    porte: "Médio",
    local: "Morro Verde",
    vacinas: "Em dia",
    historia: "Independente e inteligente, gosta de ambientes calmos.",
    imagem:
      "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=80",
  },
];

const animalGrid = document.getElementById("animalGrid");
const speciesFilter = document.getElementById("speciesFilter");
const ageFilter = document.getElementById("ageFilter");
const animalSelect = document.getElementById("animal");
const form = document.getElementById("adoptionForm");
const statusMsg = document.getElementById("statusMsg");

function createCard(animal) {
  return `
    <article class="card">
      <img src="${animal.imagem}" alt="Foto de ${animal.nome}, ${animal.especie.toLowerCase()} disponível para adoção" loading="lazy" />
      <div class="card-content">
        <h3>${animal.nome}</h3>
        <p><strong>Espécie:</strong> ${animal.especie}</p>
        <p><strong>Idade:</strong> ${animal.idade}</p>
        <p><strong>Porte:</strong> ${animal.porte}</p>
        <p><strong>Local:</strong> ${animal.local}</p>
        <p><strong>Vacinas:</strong> ${animal.vacinas}</p>
        <p><strong>História:</strong> ${animal.historia}</p>
        <div class="chips">
          <span class="chip">Perfil detalhado</span>
          <span class="chip">Pronto para adoção</span>
        </div>
      </div>
    </article>
  `;
}

function renderAnimals() {
  const selectedSpecies = speciesFilter.value;
  const selectedAge = ageFilter.value;

  const filtered = animals.filter((animal) => {
    const speciesOk = selectedSpecies === "todos" || animal.especie === selectedSpecies;
    const ageOk = selectedAge === "todos" || animal.idade === selectedAge;
    return speciesOk && ageOk;
  });

  if (filtered.length === 0) {
    animalGrid.innerHTML = "<p>Nenhum animal encontrado para este filtro.</p>";
    return;
  }

  animalGrid.innerHTML = filtered.map(createCard).join("");
}

function populateAnimalSelect() {
  animalSelect.innerHTML = '<option value="">Selecione...</option>';
  animals.forEach((animal) => {
    const option = document.createElement("option");
    option.value = animal.nome;
    option.textContent = `${animal.nome} (${animal.especie}, ${animal.idade})`;
    animalSelect.appendChild(option);
  });
}

speciesFilter.addEventListener("change", renderAnimals);
ageFilter.addEventListener("change", renderAnimals);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    statusMsg.textContent = "Verifique os campos assinalados antes de enviar.";
    statusMsg.dataset.state = "error";
    return;
  }

  statusMsg.textContent = "Candidatura enviada com sucesso. Entraremos em contacto em 48 horas.";
  statusMsg.dataset.state = "ok";
  form.reset();
});

populateAnimalSelect();
renderAnimals();
