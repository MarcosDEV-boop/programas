(() => {
  const menuToggle = document.querySelector("#menuToggle");
  const siteNav = document.querySelector("#siteNav");

  if (menuToggle && siteNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      menuToggle.textContent = "☰";
      siteNav.classList.remove("open");
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute("aria-label", expanded ? "Abrir menú" : "Cerrar menú");
      menuToggle.textContent = expanded ? "☰" : "×";
      siteNav.classList.toggle("open", !expanded);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (menuToggle.getAttribute("aria-expanded") === "true" &&
          !siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  const contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    const nameInput = contactForm.querySelector('[name="name"]');
    nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const submittedName = new FormData(contactForm).get("name");
      const name = typeof submittedName === "string" ? submittedName.trim() : "";
      if (!name) {
        nameInput.setCustomValidity("Escribí tu nombre para continuar.");
        nameInput.reportValidity();
        return;
      }

      document.querySelector("#formNote").textContent =
        `¡Gracias, ${name}! Esta es una demostración: no se enviaron tus datos.`;
    });
    contactForm.hidden = false;
  }

  const appointmentDate = document.querySelector("#appointmentDate");
  const whatsappDemoButton = document.querySelector("#whatsappDemoButton");
  const agendaNote = document.querySelector("#agendaNote");
  if (appointmentDate && whatsappDemoButton && agendaNote) {
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");
    appointmentDate.min = localDate;
    whatsappDemoButton.addEventListener("click", () => {
      agendaNote.textContent = appointmentDate.value
        ? `Fecha de prueba seleccionada: ${appointmentDate.value}. WhatsApp no está configurado; no se abrió ni envió un mensaje.`
        : "WhatsApp no está configurado; no se abrió ni envió un mensaje.";
    });
  }

  const ownerPrice = document.querySelector("#ownerPrice");
  const ownerHours = document.querySelector("#ownerHours");
  const ownerPhoto = document.querySelector("#ownerPhoto");
  const ownerPreviewButton = document.querySelector("#ownerPreviewButton");
  const ownerDemoStatus = document.querySelector("#ownerDemoStatus");
  const ownerPhotoPreview = document.querySelector("#ownerPhotoPreview");
  if (ownerPrice && ownerHours && ownerPhoto && ownerPreviewButton &&
      ownerDemoStatus && ownerPhotoPreview) {
    let previewUrl = "";
    ownerPreviewButton.addEventListener("click", () => {
      const selectedPhoto = ownerPhoto.files && ownerPhoto.files[0];
      if (selectedPhoto && !selectedPhoto.type.startsWith("image/")) {
        ownerDemoStatus.textContent = "Elegí un archivo de imagen para la vista previa.";
        return;
      }

      if (selectedPhoto) {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        previewUrl = URL.createObjectURL(selectedPhoto);
        ownerPhotoPreview.src = previewUrl;
        ownerPhotoPreview.hidden = false;
      }

      const price = ownerPrice.value.trim() || "sin definir";
      const hours = ownerHours.value.trim() || "sin definir";
      ownerDemoStatus.textContent =
        `Vista previa temporal — precio: ${price}; horario: ${hours}. No se guardó ni envió información.`;
    });

    window.addEventListener("pagehide", () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    }, { once: true });
  }

  const ownerAppointmentsButton = document.querySelector("#ownerAppointmentsButton");
  const ownerAppointmentsStatus = document.querySelector("#ownerAppointmentsStatus");
  if (ownerAppointmentsButton && ownerAppointmentsStatus) {
    ownerAppointmentsButton.addEventListener("click", () => {
      ownerAppointmentsStatus.textContent =
        "No hay turnos reales: esta demostración no consulta ni guarda reservas.";
    });
  }

  const accordion = document.querySelector(".photo-accordion");
  if (accordion) {
    const items = [...accordion.querySelectorAll(".photo-accordion-item")];
    items.forEach((item) => {
      const trigger = item.querySelector(".photo-accordion-trigger");
      const panel = document.getElementById(trigger.getAttribute("aria-controls"));

      trigger.addEventListener("click", () => {
        const opening = trigger.getAttribute("aria-expanded") !== "true";
        items.forEach((otherItem) => {
          const otherTrigger = otherItem.querySelector(".photo-accordion-trigger");
          const otherPanel = document.getElementById(otherTrigger.getAttribute("aria-controls"));
          const isOpen = otherItem === item && opening;
          otherItem.dataset.open = String(isOpen);
          otherTrigger.setAttribute("aria-expanded", String(isOpen));
          otherPanel.setAttribute("aria-hidden", String(!isOpen));
        });
      });

      panel.setAttribute("aria-hidden", String(trigger.getAttribute("aria-expanded") !== "true"));
    });
  }

  const shopTabs = [...document.querySelectorAll("#shopTabs [role='tab']")];
  const shopTabPanels = [...document.querySelectorAll(".shop-tab-panel")];
  const activateShopTab = (tab, moveFocus = false, scrollToPanel = false) => {
    if (!tab) return;
    const activePanelId = tab.getAttribute("aria-controls");
    shopTabs.forEach((item) => {
      const isActive = item === tab;
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });
    shopTabPanels.forEach((panel) => {
      panel.hidden = panel.id !== activePanelId;
    });
    if (moveFocus) tab.focus();
    const activePanel = document.getElementById(activePanelId);
    if (scrollToPanel && activePanel) activePanel.scrollIntoView({ block: "start" });
  };

  if (shopTabs.length && shopTabPanels.length) {
    shopTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateShopTab(tab, false, true));
      tab.addEventListener("keydown", (event) => {
        let nextIndex;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % shopTabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index + shopTabs.length - 1) % shopTabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = shopTabs.length - 1;
        if (nextIndex !== undefined) {
          event.preventDefault();
          activateShopTab(shopTabs[nextIndex], true, true);
        }
      });
    });
  }

  document.querySelectorAll("[data-shop-open-tab]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const tab = document.getElementById(trigger.dataset.shopOpenTab);
      if (!shopTabs.includes(tab)) return;
      activateShopTab(tab);
      document.querySelector("#shop-products").scrollIntoView({ block: "start" });
    });
  });

  const shopGrid = document.querySelector(".shop-product-grid");
  const shopSearch = document.querySelector("#shopSearch");
  const shopCategory = document.querySelector("#shopCategory");
  const shopBrand = document.querySelector("#shopBrand");
  const shopPriceFilter = document.querySelector("#shopPriceFilter");
  const shopSort = document.querySelector("#shopSort");
  const shopResetFilters = document.querySelector("#shopResetFilters");
  const shopResultCount = document.querySelector("#shopResultCount");
  const shopNoResults = document.querySelector("#shopNoResults");
  if (shopGrid && shopSearch && shopCategory && shopBrand && shopPriceFilter &&
      shopSort && shopResetFilters && shopResultCount && shopNoResults) {
    const shopProducts = [...shopGrid.querySelectorAll(".shop-product")];
    const initialOrder = new Map(shopProducts.map((product, index) => [product, index]));
    const normalizeShopText = (value) =>
      value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const categoryButtons = [...document.querySelectorAll("[data-shop-category]")];
    const brandButtons = [...document.querySelectorAll("[data-shop-brand]")];

    const applyShopFilters = () => {
      const query = normalizeShopText(shopSearch.value.trim());
      const matchingProducts = shopProducts.filter((product) => {
        const matchesText = normalizeShopText(product.textContent).includes(query);
        const matchesCategory = shopCategory.value === "all" ||
          product.dataset.category === shopCategory.value;
        const matchesBrand = shopBrand.value === "all" ||
          product.dataset.brand === shopBrand.value;
        const price = Number(product.dataset.price);
        const matchesPrice = shopPriceFilter.value === "all" ||
          (shopPriceFilter.value === "under-500" && price < 500) ||
          (shopPriceFilter.value === "500-999" && price >= 500 && price < 1000) ||
          (shopPriceFilter.value === "1000-plus" && price >= 1000);
        product.hidden = !(matchesText && matchesCategory && matchesBrand && matchesPrice);
        return !product.hidden;
      });

      matchingProducts.sort((first, second) => {
        if (shopSort.value === "low-high") {
          return Number(first.dataset.price) - Number(second.dataset.price);
        }
        if (shopSort.value === "high-low") {
          return Number(second.dataset.price) - Number(first.dataset.price);
        }
        return initialOrder.get(first) - initialOrder.get(second);
      });
      matchingProducts.forEach((product) => shopGrid.append(product));

      shopResultCount.textContent =
        `${matchingProducts.length} ${matchingProducts.length === 1 ? "producto" : "productos"} de muestra`;
      shopNoResults.hidden = matchingProducts.length > 0;
      categoryButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.shopCategory === shopCategory.value));
      });
      brandButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.shopBrand === shopBrand.value));
      });
    };

    shopSearch.addEventListener("input", applyShopFilters);
    shopCategory.addEventListener("change", applyShopFilters);
    shopBrand.addEventListener("change", applyShopFilters);
    shopPriceFilter.addEventListener("change", applyShopFilters);
    shopSort.addEventListener("change", applyShopFilters);
    shopResetFilters.addEventListener("click", () => {
      shopSearch.value = "";
      shopCategory.value = "all";
      shopBrand.value = "all";
      shopPriceFilter.value = "all";
      shopSort.value = "featured";
      applyShopFilters();
    });
    categoryButtons.forEach((button) => {
      button.addEventListener("click", () => {
        shopCategory.value = button.dataset.shopCategory;
        applyShopFilters();
        document.querySelector("#shop-products").scrollIntoView({ block: "start" });
      });
    });
    brandButtons.forEach((button) => {
      button.addEventListener("click", () => {
        shopBrand.value = button.dataset.shopBrand;
        applyShopFilters();
        activateShopTab(document.querySelector("#shop-tab-popular"));
        document.querySelector("#shop-products").scrollIntoView({ block: "start" });
      });
    });
    applyShopFilters();
  }

  const shopCartCount = document.querySelector("#shopCartCount");
  const shopCartEmpty = document.querySelector("#shopCartEmpty");
  const shopCartItems = document.querySelector("#shopCartItems");
  const shopCartSubtotal = document.querySelector("#shopCartSubtotal");
  const shopCartTotal = document.querySelector("#shopCartTotal");
  const shopCartStatus = document.querySelector("#shopCartStatus");
  const shopPrepareMessage = document.querySelector("#shopPrepareMessage");
  const shopClearCart = document.querySelector("#shopClearCart");
  const shopMessageLabel = document.querySelector(".shop-message-label");
  const shopMessage = document.querySelector("#shopMessage");
  if (shopGrid && shopCartCount && shopCartEmpty && shopCartItems && shopCartSubtotal &&
      shopCartTotal && shopCartStatus && shopPrepareMessage && shopClearCart &&
      shopMessageLabel && shopMessage) {
    const cart = new Map();
    const productButtons = [...shopGrid.querySelectorAll("[data-add-to-cart]")];
    const priceFormatter = new Intl.NumberFormat("es-UY", { maximumFractionDigits: 0 });

    const updateShopCart = () => {
      const entries = [...cart.entries()];
      const totalUnits = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
      const subtotal = entries.reduce((sum, [product, quantity]) =>
        sum + Number(product.dataset.price) * quantity, 0);
      shopCartItems.replaceChildren();

      entries.forEach(([product, quantity]) => {
        const name = product.querySelector("h3").textContent;
        const item = document.createElement("li");
        item.className = "shop-cart-line";

        const details = document.createElement("div");
        details.className = "shop-cart-product-copy";
        const title = document.createElement("h3");
        title.textContent = name;
        const brand = document.createElement("p");
        brand.textContent = `${product.dataset.brandLabel} · precio unitario UYU ${priceFormatter.format(Number(product.dataset.price))}`;
        const lineTotal = document.createElement("p");
        lineTotal.className = "shop-cart-line-total";
        lineTotal.textContent = `Subtotal de línea: UYU ${priceFormatter.format(Number(product.dataset.price) * quantity)}`;
        details.append(title, brand, lineTotal);

        const controls = document.createElement("div");
        controls.className = "shop-cart-controls";
        const decrement = document.createElement("button");
        decrement.type = "button";
        decrement.textContent = "−";
        decrement.setAttribute("aria-label", `Restar una unidad de ${name}`);
        decrement.addEventListener("click", () => {
          if (quantity <= 1) cart.delete(product);
          else cart.set(product, quantity - 1);
          updateShopCart();
        });
        const quantityOutput = document.createElement("output");
        quantityOutput.className = "shop-cart-quantity";
        quantityOutput.setAttribute("aria-label", "Cantidad");
        quantityOutput.textContent = String(quantity);
        const increment = document.createElement("button");
        increment.type = "button";
        increment.textContent = "+";
        increment.setAttribute("aria-label", `Agregar una unidad de ${name}`);
        increment.addEventListener("click", () => {
          cart.set(product, quantity + 1);
          updateShopCart();
        });
        const remove = document.createElement("button");
        remove.className = "shop-cart-remove";
        remove.type = "button";
        remove.textContent = "Quitar";
        remove.setAttribute("aria-label", `Quitar ${name} del carrito`);
        remove.addEventListener("click", () => {
          cart.delete(product);
          updateShopCart();
        });
        controls.append(decrement, quantityOutput, increment, remove);
        item.append(details, controls);
        shopCartItems.append(item);
      });

      shopCartEmpty.hidden = totalUnits > 0;
      shopPrepareMessage.disabled = totalUnits === 0;
      shopClearCart.disabled = totalUnits === 0;
      shopCartCount.textContent = String(totalUnits);
      shopCartCount.setAttribute("aria-label", `${totalUnits} ${totalUnits === 1 ? "producto" : "productos"}`);
      shopCartSubtotal.textContent = `UYU ${priceFormatter.format(subtotal)}`;
      shopCartTotal.textContent = totalUnits
        ? `UYU ${priceFormatter.format(subtotal)} + envío a confirmar`
        : "UYU 0";
      shopCartStatus.textContent = totalUnits
        ? `${totalUnits} ${totalUnits === 1 ? "unidad de muestra" : "unidades de muestra"} en el carrito.`
        : "Los productos y precios del carrito son ficticios y solo se guardan mientras esta página está abierta.";
      shopMessage.hidden = true;
      shopMessageLabel.hidden = true;
      shopMessage.value = "";
    };

    productButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const product = button.closest(".shop-product");
        cart.set(product, (cart.get(product) || 0) + 1);
        updateShopCart();
        shopCartStatus.textContent = `${product.querySelector("h3").textContent} agregado al carrito.`;
      });
    });

    shopPrepareMessage.addEventListener("click", () => {
      const entries = [...cart.entries()];
      const lines = entries.map(([product, quantity]) => {
        const name = product.querySelector("h3").textContent;
        const lineTotal = priceFormatter.format(Number(product.dataset.price) * quantity);
        return `- ${name} x ${quantity}: UYU ${lineTotal} (precio ficticio)`;
      });
      shopMessage.value = [
        "Hola, quiero consultar por este pedido de muestra:",
        ...lines,
        `Subtotal ficticio: ${shopCartSubtotal.textContent}`,
        "Envío: a confirmar",
        "",
        "Este borrador es de demostración; no se envió."
      ].join("\n");
      shopMessage.hidden = false;
      shopMessageLabel.hidden = false;
      shopCartStatus.textContent = "Borrador listo. No se abrió WhatsApp ni se envió ningún mensaje.";
    });

    shopClearCart.addEventListener("click", () => {
      cart.clear();
      updateShopCart();
    });
    updateShopCart();
  }

  const consentKey = "huellitas-cookie-choice-v1";
  const preferenceLink = document.querySelector("[data-open-cookie-settings]");
  const banner = document.createElement("section");
  banner.className = "cookie-consent";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-label", "Preferencias de cookies");

  const content = document.createElement("div");
  content.className = "cookie-consent-copy";
  const title = document.createElement("h2");
  title.textContent = "Tu privacidad importa";
  const message = document.createElement("p");
  message.textContent =
    "Esta maqueta no usa cookies analíticas ni carga servicios externos. La elección se guarda localmente para recordar tu preferencia.";
  content.append(title, message);

  const actions = document.createElement("div");
  actions.className = "cookie-consent-actions";
  const acceptButton = document.createElement("button");
  acceptButton.className = "cookie-consent-accept";
  acceptButton.type = "button";
  acceptButton.textContent = "Aceptar opcionales";
  const rejectButton = document.createElement("button");
  rejectButton.className = "cookie-consent-reject";
  rejectButton.type = "button";
  rejectButton.textContent = "Rechazar opcionales";
  const policyLink = document.createElement("a");
  policyLink.href = "cookies.html";
  policyLink.textContent = "Leer aviso de cookies";
  actions.append(acceptButton, rejectButton, policyLink);

  const status = document.createElement("p");
  status.className = "cookie-consent-status";
  status.setAttribute("aria-live", "polite");
  banner.append(content, actions, status);

  const showBanner = () => {
    if (!banner.isConnected) document.body.append(banner);
    banner.hidden = false;
  };
  const closeBanner = () => {
    banner.hidden = true;
  };
  const saveChoice = (choice) => {
    try {
      window.localStorage.setItem(consentKey, choice);
      closeBanner();
    } catch (error) {
      status.textContent =
        "No se pudo guardar tu elección en este navegador. En esta maqueta no se activan servicios opcionales.";
    }
  };

  try {
    if (!window.localStorage.getItem(consentKey)) showBanner();
  } catch (error) {
    showBanner();
    status.textContent =
      "No se puede leer una preferencia guardada. En esta maqueta no se activan servicios opcionales.";
  }

  acceptButton.addEventListener("click", () => saveChoice("accepted"));
  rejectButton.addEventListener("click", () => saveChoice("rejected"));
  if (preferenceLink) {
    preferenceLink.addEventListener("click", showBanner);
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
