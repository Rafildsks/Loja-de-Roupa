// VARIÁVEIS GLOBAIS
let carrinho = [];
let pedidoAtual = null;
let todosProdutos = [];
let todasCategorias = [];

// Carregar dados do JSON
async function carregarDados() {
  try {
    const response = await fetch("dados.json");
    const data = await response.json();
    todosProdutos = data.produtos;
    todasCategorias = data.categorias;
    console.log("Dados carregados com sucesso:", data);
  } catch (error) {
    console.error("Erro ao carregar dados:", error);
  }
}

// ==================== FUNÇÃO PARA RENDERIZAR PRODUTOS ====================
function renderizarProdutos(categoria) {
  const produtosCategoria = todosProdutos.filter(
    (p) => p.categoria === categoria,
  );
  const container = document.getElementById(categoria);

  if (!container) return;

  container.innerHTML = "";
  const gridDiv = document.createElement("div");
  gridDiv.className = "produtos-grid";

  produtosCategoria.forEach((produto) => {
    const produtoDiv = document.createElement("div");
    produtoDiv.className = "produto-card";
    produtoDiv.innerHTML = `
            <div class="produto-img">${produto.emoji}</div>
            <h3>${produto.nome}</h3>
            <p class="categoria-tag">${getCategoriaName(produto.categoria)}</p>
            <div class="preco">
                <span class="preco-original">R$ ${produto.preco_original.toFixed(2)}</span>
                <span class="preco-desconto">R$ ${produto.preco_desconto.toFixed(2)}</span>
            </div>
            <div class="rating">${"⭐".repeat(produto.avaliacao)} (${produto.reviews})</div>
            <div class="estoque-info" style="font-size: 12px; color: #666; margin: 8px 0;">
                ${produto.estoque > 10 ? `<span style="color: #28a745;">✓ Em Estoque (${produto.estoque})</span>` : `<span style="color: #dc3545;">Apenas ${produto.estoque} disponíveis</span>`}
            </div>
            <button class="btn-add-cart" data-id="${produto.id}" data-nome="${produto.nome}" data-preco="${produto.preco_desconto}">
                Adicionar ao Carrinho
            </button>
        `;
    gridDiv.appendChild(produtoDiv);
  });

  container.appendChild(gridDiv);

  // Adicionar listeners aos novos botões
  gridDiv.querySelectorAll(".btn-add-cart").forEach((botao) => {
    botao.addEventListener("click", adicionarAoCarrinho);
  });
}

function getCategoriaName(slug) {
  const categoria = todasCategorias.find((c) => c.slug === slug);
  return categoria ? categoria.nome : "Categoria";
}

// ELEMENTOS DO DOM
const cartIcon = document.querySelector(".cart");
const cartCount = document.querySelector(".cart-count");
const categoriaTitulo = document.getElementById("categoria-titulo");

// ELEMENTOS DO MODAL
const cartModal = document.getElementById("cartModal");
const paymentModal = document.getElementById("paymentModal");
const successModal = document.getElementById("successModal");
const closeButtons = document.querySelectorAll(".close");
const btnCheckout = document.getElementById("btnCheckout");
const btnFinalize = document.getElementById("btnFinalize");
const btnContinue = document.getElementById("btnContinue");
const creditCardSection = document.getElementById("creditCardSection");

// ELEMENTOS DE ABAS
const tabBtns = document.querySelectorAll(".tab-btn");
const tabPanes = document.querySelectorAll(".tab-pane");

// ==================== FUNÇÃO PARA LER PARÂMETRO DA URL ====================
function obterParametroURL(parametro) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(parametro);
}

// ==================== SISTEMA DE ABAS ====================
function ativarAba(nomeCategoria) {
  // Remove active de todas as abas
  tabBtns.forEach((b) => b.classList.remove("active"));
  tabPanes.forEach((p) => p.classList.remove("active"));

  // Adiciona active à aba correspondente
  const btnAtivo = document.querySelector(`[data-category="${nomeCategoria}"]`);
  const paneAtiva = document.getElementById(nomeCategoria);

  if (btnAtivo && paneAtiva) {
    btnAtivo.classList.add("active");
    paneAtiva.classList.add("active");

    // Atualiza o título
    const nomeExibicao = {
      camisetas: "Camisetas",
      calcas: "Calças",
      jaquetas: "Jaquetas",
      tenis: "Tênis",
      acessorios: "Acessórios",
    };
    categoriaTitulo.textContent = nomeExibicao[nomeCategoria] || "Produtos";
  }
}

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");
    ativarAba(category);
  });
});

// ==================== FUNÇÕES DO CARRINHO ====================
function atualizarContadorCarrinho() {
  cartCount.textContent = carrinho.length;
}

function adicionarAoCarrinho(e) {
  const nome = e.target.getAttribute("data-nome");
  const preco = parseFloat(e.target.getAttribute("data-preco"));

  const produto = {
    id: Date.now(),
    nome: nome,
    preco: preco,
  };

  carrinho.push(produto);
  atualizarContadorCarrinho();

  // Feedback visual
  e.target.textContent = "✓ Adicionado!";
  e.target.style.backgroundColor = "#28a745";

  setTimeout(() => {
    e.target.textContent = "Adicionar ao Carrinho";
    e.target.style.backgroundColor = "#667eea";
  }, 2000);
}

function abrirCarrinho() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  atualizarModalCarrinho();
  cartModal.classList.add("active");
}

function atualizarModalCarrinho() {
  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalSpan = document.getElementById("cartTotal");

  cartItemsDiv.innerHTML = "";
  let total = 0;

  carrinho.forEach((produto, index) => {
    total += produto.preco;

    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${produto.nome}</h4>
                <span class="cart-item-price">R$ ${produto.preco.toFixed(2)}</span>
            </div>
            <button class="cart-item-remove" onclick="removerDoCarrinho(${index})">Remover</button>
        `;
    cartItemsDiv.appendChild(itemDiv);
  });

  cartTotalSpan.textContent = `R$ ${total.toFixed(2)}`;
}

function removerDoCarrinho(index) {
  carrinho.splice(index, 1);
  atualizarContadorCarrinho();
  atualizarModalCarrinho();

  if (carrinho.length === 0) {
    fecharModal(cartModal);
  }
}

function limparCarrinho() {
  carrinho = [];
  atualizarContadorCarrinho();
}

// ==================== FUNÇÕES DE PAGAMENTO ====================
function abrirPagamento() {
  fecharModal(cartModal);

  const total = carrinho.reduce((sum, item) => sum + item.preco, 0);

  const paymentSummaryDiv = document.getElementById("paymentSummary");
  paymentSummaryDiv.innerHTML = "";

  carrinho.forEach((produto) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "payment-summary-item";
    itemDiv.innerHTML = `
            <span>${produto.nome}</span>
            <span>R$ ${produto.preco.toFixed(2)}</span>
        `;
    paymentSummaryDiv.appendChild(itemDiv);
  });

  const totalDiv = document.createElement("div");
  totalDiv.className = "payment-summary-item";
  totalDiv.style.marginTop = "10px";
  totalDiv.innerHTML = `
        <span>TOTAL:</span>
        <span>R$ ${total.toFixed(2)}</span>
    `;
  paymentSummaryDiv.appendChild(totalDiv);

  paymentModal.classList.add("active");
}

function validarFormularioPagamento() {
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;
  const number = document.getElementById("number").value;
  const neighborhood = document.getElementById("neighborhood").value;
  const city = document.getElementById("city").value;
  const state = document.getElementById("state").value;
  const zipcode = document.getElementById("zipcode").value;

  if (
    !fullName ||
    !email ||
    !phone ||
    !address ||
    !number ||
    !neighborhood ||
    !city ||
    !state ||
    !zipcode
  ) {
    alert("Por favor, preencha todos os campos obrigatórios!");
    return false;
  }

  if (!validarEmail(email)) {
    alert("Por favor, insira um e-mail válido!");
    return false;
  }

  const paymentMethod = document.querySelector(
    'input[name="paymentMethod"]:checked',
  ).value;

  if (paymentMethod === "credit" || paymentMethod === "debit") {
    const cardName = document.getElementById("cardName").value;
    const cardNumber = document.getElementById("cardNumber").value;
    const expiryDate = document.getElementById("expiryDate").value;
    const cvv = document.getElementById("cvv").value;

    if (!cardName || !cardNumber || !expiryDate || !cvv) {
      alert("Por favor, preencha os dados do cartão!");
      return false;
    }

    if (cardNumber.replace(/\s/g, "").length < 13) {
      alert("Número do cartão inválido!");
      return false;
    }

    if (!/^\d{2}\/\d{2}$/.test(expiryDate)) {
      alert("Data de validade deve estar no formato MM/AA!");
      return false;
    }

    if (!/^\d{3}$/.test(cvv)) {
      alert("CVV deve conter 3 dígitos!");
      return false;
    }
  }

  return true;
}

function finalizarCompra() {
  if (!validarFormularioPagamento()) {
    return;
  }

  const fullName = document.getElementById("fullName").value;
  const paymentMethod = document.querySelector(
    'input[name="paymentMethod"]:checked',
  ).value;
  const total = carrinho.reduce((sum, item) => sum + item.preco, 0);

  pedidoAtual = {
    numero: Math.floor(Math.random() * 1000000),
    cliente: fullName,
    metodo: paymentMethod,
    total: total,
    data: new Date().toLocaleDateString("pt-BR"),
    itens: carrinho.length,
  };

  fecharModal(paymentModal);

  const successMessage = document.getElementById("successMessage");
  successMessage.innerHTML = `
        <p><strong>Número do Pedido:</strong> #${pedidoAtual.numero}</p>
        <p><strong>Cliente:</strong> ${pedidoAtual.cliente}</p>
        <p><strong>Total:</strong> R$ ${pedidoAtual.total.toFixed(2)}</p>
        <p><strong>Itens:</strong> ${pedidoAtual.itens}</p>
        <p><strong>Data:</strong> ${pedidoAtual.data}</p>
        <p style="margin-top: 20px; color: #28a745; font-weight: bold;">Seu pedido foi confirmado com sucesso!</p>
    `;

  successModal.classList.add("active");

  limparCarrinho();
  limparFormularioPagamento();
}

function limparFormularioPagamento() {
  document.getElementById("fullName").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("address").value = "";
  document.getElementById("number").value = "";
  document.getElementById("complement").value = "";
  document.getElementById("neighborhood").value = "";
  document.getElementById("city").value = "";
  document.getElementById("state").value = "";
  document.getElementById("zipcode").value = "";
  document.getElementById("cardName").value = "";
  document.getElementById("cardNumber").value = "";
  document.getElementById("expiryDate").value = "";
  document.getElementById("cvv").value = "";
}

// ==================== FUNÇÕES DE MODAL ====================
function fecharModal(modal) {
  modal.classList.remove("active");
}

closeButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.closest(".modal").classList.remove("active");
  });
});

window.addEventListener("click", (e) => {
  if (e.target === cartModal) {
    fecharModal(cartModal);
  }
  if (e.target === paymentModal) {
    fecharModal(paymentModal);
  }
  if (e.target === successModal) {
    fecharModal(successModal);
  }
});

// ==================== OUTRAS FUNÇÕES ====================
function validarEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function formatarNumeroCartao(input) {
  let value = input.value.replace(/\s/g, "");
  let formattedValue = value.match(/.{1,4}/g)?.join(" ") || value;
  input.value = formattedValue;
}

function formatarDataValidade(input) {
  let value = input.value.replace(/\D/g, "");
  if (value.length >= 2) {
    value = value.slice(0, 2) + "/" + value.slice(2, 4);
  }
  input.value = value;
}

// ==================== EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", async () => {
  // Carregar dados primeiro
  await carregarDados();

  // Renderizar produtos de todas as categorias
  ["camisetas", "calcas", "jaquetas", "tenis", "acessorios"].forEach(
    (categoria) => {
      renderizarProdutos(categoria);
    },
  );

  // Ler categoria da URL e ativar a aba correspondente
  const categoriaURL = obterParametroURL("categoria");
  if (categoriaURL) {
    ativarAba(categoriaURL);
  } else {
    ativarAba("camisetas");
  }

  // Evento de clique no carrinho
  cartIcon.addEventListener("click", abrirCarrinho);

  // Botão checkout
  if (btnCheckout) {
    btnCheckout.addEventListener("click", abrirPagamento);
  }

  // Botão finalizar compra
  if (btnFinalize) {
    btnFinalize.addEventListener("click", finalizarCompra);
  }

  // Botão continuar comprando
  if (btnContinue) {
    btnContinue.addEventListener("click", () => {
      fecharModal(successModal);
    });
  }

  // Formatar número do cartão
  const cardNumberInput = document.getElementById("cardNumber");
  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", function () {
      formatarNumeroCartao(this);
    });
  }

  // Formatar data de validade
  const expiryDateInput = document.getElementById("expiryDate");
  if (expiryDateInput) {
    expiryDateInput.addEventListener("input", function () {
      formatarDataValidade(this);
    });
  }

  // Mostrar/ocultar seção de cartão de crédito
  const paymentMethodRadios = document.querySelectorAll(
    'input[name="paymentMethod"]',
  );
  paymentMethodRadios.forEach((radio) => {
    radio.addEventListener("change", function () {
      if (this.value === "credit" || this.value === "debit") {
        creditCardSection.style.display = "block";
        document.getElementById("cardName").required = true;
        document.getElementById("cardNumber").required = true;
        document.getElementById("expiryDate").required = true;
        document.getElementById("cvv").required = true;
      } else {
        creditCardSection.style.display = "none";
        document.getElementById("cardName").required = false;
        document.getElementById("cardNumber").required = false;
        document.getElementById("expiryDate").required = false;
        document.getElementById("cvv").required = false;
      }
    });
  });
});
