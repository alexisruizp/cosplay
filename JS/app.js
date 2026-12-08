const photos = [
  {
    title: "Cantarella",
    game: "Wuthering Waves",
    framing: "Plano medio · exterior",
    categoryLabel: "Exterior",
    image: "./images/cosplay-lila-exterior.jpg",
    alt: "Cosplayer con peluca lila y vestuario blanco y azul, retratada frente a vegetación desenfocada",
    reference: 1,
    description:
      "Cosplay de Cantarella, personaje de Wuthering Waves. El fondo de vegetación queda desenfocado y ayuda a centrar la atención en la peluca lila y el vestuario blanco y azul.",
  },
  {
    title: "Nefer",
    game: "Genshin Impact",
    framing: "Plano medio · interior",
    categoryLabel: "Interior",
    image: "./images/cosplay-verde-interior.jpg",
    alt: "Cosplayer con peluca negra y vestuario oscuro con detalles verdes y dorados en un espacio interior",
    reference: 2,
    description:
      "Cosplay de Nefer, personaje de Genshin Impact. Los detalles verdes y dorados contrastan con el vestuario oscuro y el fondo de exhibición.",
  },
  {
    title: "Mavuika",
    game: "Genshin Impact",
    framing: "Plano medio · exterior",
    categoryLabel: "Exterior",
    image: "./images/cosplay-rojo-exterior.jpg",
    alt: "Cosplayer de peluca roja posando frente a rocas junto al agua",
    reference: 3,
    description:
      "Cosplay de Mavuika, personaje de Genshin Impact. El color rojo del cabello y el vestuario destaca frente a los tonos neutros del paisaje.",
  },
  {
    title: "Zani",
    game: "Wuthering Waves",
    framing: "Primer plano · fondo neutro",
    categoryLabel: "Retrato",
    image: "./images/cosplay-blanco-retrato.jpg",
    alt: "Cosplayer con peluca blanca y accesorios negros frente a una pared de concreto",
    reference: 4,
    description:
      "Cosplay de Zani, personaje de Wuthering Waves. El fondo de concreto mantiene la atención en la peluca blanca y los accesorios negros.",
  },
  {
    title: "Evelyn",
    game: "Zenless Zone Zero",
    framing: "Primer plano · interior",
    categoryLabel: "Interior",
    image: "./images/cosplay-rubio-interior.jpg",
    alt: "Cosplayer de peluca rubia en un interior con objetos de exhibición al fondo",
    reference: 5,
    description:
      "Cosplay de Evelyn, personaje de Zenless Zone Zero. El encuadre cercano muestra el maquillaje y los detalles negros del vestuario.",
  },
];

const STORAGE_KEY = "cosplayEnFoco.trabajos";
const statuses = ["Pendiente", "En proceso", "Completado"];
const galleryGrid = document.getElementById("galleryGrid");
const photoDialog = document.getElementById("photoDialog");
const bookingForm = document.getElementById("bookingForm");
const orderDate = document.getElementById("orderDate");
const deliveryDate = document.getElementById("deliveryDate");
const formMessage = document.getElementById("formMessage");
const workList = document.getElementById("workList");
const pendingCount = document.getElementById("pendingCount");
const pendingEmpty = document.getElementById("pendingEmpty");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

const workApi = {
  getAll() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return [];

    const works = JSON.parse(stored);
    if (!Array.isArray(works)) {
      throw new Error("Los datos guardados no tienen el formato esperado.");
    }
    return works;
  },

  create(work) {
    const works = this.getAll();
    const savedWork = {
      ...work,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    };
    works.unshift(savedWork);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(works));
    return savedWork;
  },

  updateStatus(id, status) {
    if (!statuses.includes(status)) {
      throw new Error("El estatus seleccionado no es válido.");
    }

    const works = this.getAll();
    const work = works.find((item) => item.id === id);
    if (!work) {
      throw new Error("No se encontró el trabajo que intentas actualizar.");
    }

    work.status = status;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(works));
    return works;
  },
};

function createPhotoCard(photo, index) {
  const article = document.createElement("article");
  article.className = "photo-card";

  const button = document.createElement("button");
  button.className = "photo-card__open";
  button.type = "button";
  button.dataset.photoIndex = String(index);
  button.setAttribute("aria-label", `Ver detalles de ${photo.title}`);

  const image = document.createElement("img");
  image.src = photo.image;
  image.alt = photo.alt;
  image.loading = "lazy";
  image.width = 900;
  image.height = 620;

  const copy = document.createElement("span");
  copy.className = "photo-card__copy";

  const game = document.createElement("span");
  game.className = "photo-card__category";
  game.textContent = photo.game;

  const title = document.createElement("span");
  title.className = "photo-card__title";
  title.textContent = photo.title;

  const framing = document.createElement("span");
  framing.className = "photo-card__subtitle";
  framing.textContent = photo.framing;

  const reference = document.createElement("span");
  reference.className = "photo-card__reference";
  reference.textContent = `[${photo.reference}]`;
  reference.setAttribute("aria-label", `Referencia ${photo.reference}`);

  copy.append(game, title, framing);
  button.append(image, copy, reference);
  article.append(button);
  return article;
}

function renderGallery() {
  galleryGrid.replaceChildren(...photos.map(createPhotoCard));
}

function showPhoto(photo) {
  document.getElementById("dialogImage").src = photo.image;
  document.getElementById("dialogImage").alt = photo.alt;
  document.getElementById("dialogCategory").textContent =
    `${photo.game} · ${photo.categoryLabel} · ${photo.framing}`;
  document.getElementById("dialogTitle").textContent = photo.title;
  document.getElementById("dialogDescription").textContent = photo.description;
  photoDialog.showModal();
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
  }).format(amount);
}

function createWorkCard(work) {
  const article = document.createElement("article");
  article.className = "work-card";

  const heading = document.createElement("div");
  heading.className = "work-card__heading";
  const name = document.createElement("h4");
  name.textContent = work.customerName;
  const statusLabel = document.createElement("label");
  statusLabel.className = "work-card__status";
  statusLabel.append("Estatus ");

  const statusSelect = document.createElement("select");
  statusSelect.dataset.workId = work.id;
  statusSelect.setAttribute("aria-label", `Estatus del trabajo de ${work.customerName}`);
  statuses.forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    option.selected = status === work.status;
    statusSelect.append(option);
  });
  statusLabel.append(statusSelect);
  heading.append(name, statusLabel);

  const dates = document.createElement("p");
  dates.className = "work-card__dates";
  dates.textContent = `Pedido: ${work.orderDate} · Entrega: ${work.deliveryDate}`;

  const deposit = document.createElement("p");
  deposit.className = "work-card__deposit";
  deposit.textContent = `Anticipo: ${formatCurrency(Number(work.deposit))}`;

  const description = document.createElement("p");
  description.className = "work-card__description";
  description.textContent = work.description;

  article.append(heading, dates, deposit, description);
  return article;
}

function renderWorkList() {
  const works = workApi.getAll();
  const numberPending = works.filter((work) => work.status === "Pendiente").length;
  pendingCount.textContent = String(numberPending);
  pendingEmpty.hidden = works.length > 0;
  workList.replaceChildren(...works.map(createWorkCard));
}

function showStorageError(error) {
  formMessage.textContent =
    `No se pudieron guardar o leer los trabajos: ${error.message}`;
  formMessage.classList.add("form-message--error");
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function updateDateRules() {
  const today = localDateString(new Date());
  orderDate.min = today;
  deliveryDate.min = orderDate.value || today;
  deliveryDate.setCustomValidity(
    orderDate.value && deliveryDate.value < orderDate.value
      ? "La fecha de entrega debe ser igual o posterior a la fecha del pedido."
      : "",
  );
}

renderGallery();
orderDate.value = localDateString(new Date());
updateDateRules();

try {
  renderWorkList();
} catch (error) {
  pendingEmpty.hidden = false;
  pendingEmpty.textContent = "No se pudieron cargar los trabajos guardados.";
  showStorageError(error);
}

galleryGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;

  const photo = photos[Number(button.dataset.photoIndex)];
  if (photo) showPhoto(photo);
});

document.getElementById("dialogClose").addEventListener("click", () => {
  photoDialog.close();
});

photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) photoDialog.close();
});

orderDate.addEventListener("input", updateDateRules);
deliveryDate.addEventListener("input", updateDateRules);

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateDateRules();
  if (!bookingForm.reportValidity()) return;

  const work = {
    customerName: document.getElementById("customerName").value.trim(),
    orderDate: orderDate.value,
    deposit: Number(document.getElementById("deposit").value),
    deliveryDate: deliveryDate.value,
    description: document.getElementById("workDescription").value.trim(),
    status: document.getElementById("workStatus").value,
  };

  if (!work.customerName || !work.description || work.deposit < 0) {
    formMessage.textContent = "Revisa los datos: el nombre, la descripción y un anticipo válido son obligatorios.";
    formMessage.classList.add("form-message--error");
    return;
  }

  try {
    workApi.create(work);
    renderWorkList();
    bookingForm.reset();
    orderDate.value = localDateString(new Date());
    updateDateRules();
    formMessage.textContent = "Trabajo guardado en esta computadora.";
    formMessage.classList.remove("form-message--error");
  } catch (error) {
    showStorageError(error);
  }
});

workList.addEventListener("change", (event) => {
  const select = event.target.closest("[data-work-id]");
  if (!select) return;

  try {
    workApi.updateStatus(select.dataset.workId, select.value);
    renderWorkList();
    formMessage.textContent = "Estatus actualizado.";
    formMessage.classList.remove("form-message--error");
  } catch (error) {
    showStorageError(error);
  }
});

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
  siteNav.classList.toggle("site-nav--open", !expanded);
});

siteNav.addEventListener("click", (event) => {
  if (!event.target.closest("a")) return;
  siteNav.classList.remove("site-nav--open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
});
