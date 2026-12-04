let carrinho = [];
const PRECO_UNITARIO = 10.00;
const SEU_WHATSAPP = "5511939325269";

// === CONTROLE DOS BOTÕES DE QUANTIDADE (-, +, +10) EM CADA CARD ===
document.querySelectorAll('.card-produto').forEach(card => {
  const inputQtd = card.querySelector('.qtd-input');
  const btnMenos = card.querySelector('.btn-menos');
  const btnMais = card.querySelector('.btn-mais');
  const btnMais10 = card.querySelector('.btn-mais10');

  if (btnMenos && btnMais && btnMais10 && inputQtd) {
    btnMenos.addEventListener('click', () => {
      let valor = parseInt(inputQtd.value) || 1;
      if (valor > 1) inputQtd.value = valor - 1;
    });

    btnMais.addEventListener('click', () => {
      let valor = parseInt(inputQtd.value) || 1;
      inputQtd.value = valor + 1;
    });

    btnMais10.addEventListener('click', () => {
      let valor = parseInt(inputQtd.value) || 1;
      inputQtd.value = valor + 10;
    });
  }
});

// === ABRE E FECHA O MODAL DO CARRINHO ===
function abrirModal() {
  document.getElementById('modal-carrinho').style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modal-carrinho').style.display = 'none';
}

// === ATUALIZA LISTA, CONTADOR E VALOR TOTAL ===
function atualizarCarrinho() {
  const lista = document.getElementById('lista-carrinho');
  const contador = document.getElementById('qtd-itens');
  const totalEl = document.getElementById('valor-total');
  
  lista.innerHTML = '';
  contador.innerText = carrinho.length;

  carrinho.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'item-carrinho';
    li.innerHTML = `
      <span>Brownie ${item} (R$ ${PRECO_UNITARIO.toFixed(2).replace('.', ',')})</span>
      <button class="btn-remover-item" onclick="removerItem(${index})">Remover</button>
    `;
    lista.appendChild(li);
  });

  const total = carrinho.length * PRECO_UNITARIO;
  totalEl.innerText = total.toFixed(2).replace('.', ',');
}

// === ADICIONAR AO CARRINHO (LÊ A QUANTIDADE DO CARD) ===
document.querySelectorAll('.btn-adicionar').forEach(botao => {
  botao.addEventListener('click', (evento) => {
    const card = evento.target.closest('.card-produto');
    const nomeProduto = card.querySelector('h3').innerText;
    const inputQtd = card.querySelector('.qtd-input');
    const quantidade = inputQtd ? (parseInt(inputQtd.value) || 1) : 1;

    for (let i = 0; i < quantidade; i++) {
      carrinho.push(nomeProduto);
    }
    
    if (inputQtd) inputQtd.value = 1; // Volta o seletor para 1 após adicionar
    atualizarCarrinho();
  });
});

// === COMPRAR AGORA (LÊ A QUANTIDADE E ABRE O CARRINHO) ===
document.querySelectorAll('.btn-comprar').forEach(botao => {
  botao.addEventListener('click', (evento) => {
    const card = evento.target.closest('.card-produto');
    const nomeProduto = card.querySelector('h3').innerText;
    const inputQtd = card.querySelector('.qtd-input');
    const quantidade = inputQtd ? (parseInt(inputQtd.value) || 1) : 1;

    for (let i = 0; i < quantidade; i++) {
      carrinho.push(nomeProduto);
    }

    if (inputQtd) inputQtd.value = 1;
    atualizarCarrinho();
    abrirModal();
  });
});

function removerItem(index) {
  carrinho.splice(index, 1);
  atualizarCarrinho();
}

function limparCarrinho() {
  carrinho = [];
  atualizarCarrinho();
}

// === ENVIA O PEDIDO PARA O WHATSAPP ===
function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  const pagamento = document.getElementById('forma-pagamento').value;
  const total = (carrinho.length * PRECO_UNITARIO).toFixed(2).replace('.', ',');
  
  let mensagem = `*Novo Pedido - Wrong Cake* 🍫\n\n`;
  carrinho.forEach((item, i) => {
    mensagem += `${i + 1}. Brownie ${item}\n`;
  });
  mensagem += `\n*Total:* R$ ${total}`;
  mensagem += `\n*Pagamento:* ${pagamento}`;

  const url = "https://api.whatsapp.com/send?phone=" + SEU_WHATSAPP + "&text=" + encodeURIComponent(mensagem);
  window.location.href = url;
}
