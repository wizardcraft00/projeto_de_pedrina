"use strict";

class Produto {
  constructor(id, nome, preco, imagem, categoria, estoque, descricao) {
    Object.assign(this, { id, nome, preco, imagem, categoria, estoque, descricao });
  }
  card() {
    const article = document.createElement("article");
    article.className = "card";
    article.innerHTML = `
      <img src="./imgs/${this.imagem}" alt="${this.nome}">
      <div class="card-conteudo">
        <h3>${this.nome}</h3>
        <p class="preco">${formatarPreco(this.preco)}</p>
        <a class="btn btn-secundario" href="detalhes.html?id=${this.id}">Ver detalhes</a>
        <button class="btn" data-add="${this.id}" ${this.estoque < 1 ? "disabled" : ""}>Adicionar</button>
      </div>`;
    return article;
  }
  detalhe() {
    return `<div class="detalhe-grid"><div class="detalhe-imagem"><img src="./imgs/${this.imagem}" alt="${this.nome}"></div>
      <div class="detalhe-info"><span class="tag">${this.categoria}</span><h1>${this.nome}</h1>
      <p class="preco preco-grande">${formatarPreco(this.preco)}</p><p>${this.descricao}</p>
      <p class="estoque">${this.estoque > 0 ? `${this.estoque} unidades em estoque` : "Produto indisponível"}</p>
      <button class="btn" data-add="${this.id}" ${this.estoque < 1 ? "disabled" : ""}>Adicionar ao carrinho</button>
      <p class="aviso">Imagem ilustrativa. Consulte a disponibilidade antes da compra.</p></div></div>`;
  }
}
const lista = [
  new Produto(1,"Teclado Mecânico RGB",189.90,"teclado_mecanico.jpg","Teclados",12,"Teclado mecânico com iluminação RGB para uma digitação precisa e confortável."),
  new Produto(2,"Mouse Gamer RGB",89.90,"mouse_gamer.jpg","Mouses",5,"Mouse gamer com iluminação RGB e resposta precisa para suas partidas."),
  new Produto(3,"Headset Gamer",159.90,"headsetgamer.jpg","Headsets",23,"Headset confortável com áudio imersivo para jogos e comunicação."),
  new Produto(4,"Mousepad Gamer RGB",69.90,"mousepad.jpg","Acessórios",10,"Mousepad amplo com iluminação RGB para completar seu setup."),
  new Produto(5,"Teclado Gamer",129.90,"teclado.jpg","Teclados",8,"Teclado gamer para o uso diário, estudos e jogos."),
  new Produto(6,"Mousepad Gamer",39.90,"mousepad1.jpg","Acessórios",15,"Superfície para movimentos suaves e controle durante as partidas."),
  new Produto(7,"Mousepad Estendido",59.90,"mousepad2.jpg","Acessórios",7,"Mousepad de tamanho estendido para teclado e mouse."),
  new Produto(8,"PC Gamer",2499.90,"pc_gamer.jpg","Acessórios",3,"Computador gamer para compor uma estação de jogos e produtividade.")
];
const formatarPreco = valor => valor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const encontrarProduto = id => lista.find(p => p.id === Number(id));

class Carrinho {
  constructor() {
    try {
      const dados = JSON.parse(localStorage.getItem("nexus-carrinho")) || [];
      this.itens = Array.isArray(dados) ? dados.filter(i =>
        i && Number.isInteger(Number(i.id)) && Number.isInteger(Number(i.quantidade)) &&
        encontrarProduto(i.id) && Number(i.quantidade) > 0
      ).map(i => ({ id: Number(i.id), quantidade: Math.min(Number(i.quantidade), encontrarProduto(i.id).estoque) })) : [];
    } catch { this.itens = []; }
  }
  salvar() {
    try { localStorage.setItem("nexus-carrinho", JSON.stringify(this.itens)); }
    catch (erro) { console.warn("Não foi possível salvar o carrinho neste navegador.", erro); }
    atualizarCarrinho();
  }
  adicionar(id) {
    const produto = encontrarProduto(id);
    if (!produto || produto.estoque < 1) return;
    const item = this.itens.find(i => i.id === produto.id);
    if (item) {
      if (item.quantidade >= produto.estoque) {
        alert("Você já adicionou todo o estoque disponível deste produto.");
        return;
      }
      item.quantidade++;
    } else this.itens.push({id:produto.id,quantidade:1});
    this.salvar();
    abrirCarrinho();
  }
  alterar(id, delta) {
    const item = this.itens.find(i => i.id === Number(id));
    const produto = encontrarProduto(id);
    if (!item || !produto) return;
    item.quantidade += delta;
    if (item.quantidade <= 0) this.itens = this.itens.filter(i => i.id !== Number(id));
    else item.quantidade = Math.min(item.quantidade, produto.estoque);
    this.salvar();
  }
  remover(id) { this.itens = this.itens.filter(i => i.id !== Number(id)); this.salvar(); }
  quantidade() { return this.itens.reduce((s,i) => s+i.quantidade,0); }
  total() { return this.itens.reduce((s,i) => {const p=encontrarProduto(i.id); return s+(p?p.preco*i.quantidade:0);},0); }
}
const carrinho = new Carrinho();

function renderizarProdutos(elemento, produtos) {
  elemento.innerHTML = "";
  if (produtos.length === 0) {
    elemento.innerHTML = '<p class="vazio">Nenhum produto encontrado.</p>';
    return;
  }

  for (let i = 0; i < produtos.length; i++) {
    const item = produtos[i];
    elemento.append(item.card());
  }
}
function atualizarCarrinho() {
  document.querySelectorAll(".cart-count").forEach(el => el.textContent = carrinho.quantidade());
  const area = document.getElementById("cart-items"), total = document.getElementById("cart-total");
  if (!area || !total) return;
  if (!carrinho.itens.length) area.innerHTML = '<p class="vazio">Seu carrinho está vazio.</p>';
  else area.innerHTML = carrinho.itens.map(i => {
    const p=encontrarProduto(i.id); if(!p) return "";
    return `<div class="cart-item"><div><strong>${p.nome}</strong><small>${formatarPreco(p.preco)} cada</small></div>
      <div class="quantidade"><button data-quantity="${p.id}" data-delta="-1" aria-label="Diminuir">−</button><span>${i.quantidade}</span><button data-quantity="${p.id}" data-delta="1" aria-label="Aumentar">+</button></div>
      <button class="remover" data-remove="${p.id}" aria-label="Remover ${p.nome}">×</button></div>`;
  }).join("");
  total.innerHTML = `Total <strong>${formatarPreco(carrinho.total())}</strong>`;
}
function abrirCarrinho() { const el=document.getElementById("cart-overlay"); if(el){el.hidden=false; document.body.classList.add("sem-scroll");} }
function fecharCarrinho() { const el=document.getElementById("cart-overlay"); if(el){el.hidden=true; document.body.classList.remove("sem-scroll");} }

document.addEventListener("click", e => {
  const add=e.target.closest("[data-add]"); if(add) carrinho.adicionar(add.dataset.add);
  const open=e.target.closest("[data-open-cart]"); if(open){atualizarCarrinho();abrirCarrinho();}
  if(e.target.closest("[data-close-cart]") || e.target.id==="cart-overlay") fecharCarrinho();
  const qty=e.target.closest("[data-quantity]"); if(qty) carrinho.alterar(qty.dataset.quantity,Number(qty.dataset.delta));
  const remove=e.target.closest("[data-remove]"); if(remove) carrinho.remover(remove.dataset.remove);
});
document.addEventListener("keydown", e => {if(e.key==="Escape") fecharCarrinho();});

// Botão "Sobre": ao clicar (ou abrir a página com #sobre), ganha destaque no menu.
function marcarSobre() {
  const sobre = document.querySelector(".menu-sobre");
  if (!sobre) return;
  const noSobre = location.hash === "#sobre";
  const inicio = document.querySelector('.menu a[href="index.html"]');
  sobre.classList.toggle("ativo", noSobre);
  if (inicio && document.getElementById("sobre")) inicio.classList.toggle("ativo", !noSobre);
  if (noSobre) { sobre.classList.remove("pulsar"); void sobre.offsetWidth; sobre.classList.add("pulsar"); }
}
document.addEventListener("click", e => {
  const sobre = e.target.closest(".menu-sobre");
  if (sobre && sobre.getAttribute("href") === "#sobre") setTimeout(marcarSobre, 0);
});
window.addEventListener("hashchange", marcarSobre);
document.addEventListener("DOMContentLoaded", marcarSobre);
document.addEventListener("DOMContentLoaded", () => {
  atualizarCarrinho();
  const abas=[...document.querySelectorAll("[data-categoria]")];
  if(abas.length) {
    let categoriaAtual="Todos";
    const aplicarFiltros=()=>{
      // Filtra os próprios objetos da lista pela categoria escolhida.
      const itens=lista.filter(produto => categoriaAtual==="Todos" || produto.categoria===categoriaAtual);

      // Cada objeto cria seu card pelo método card() da classe Produto.
      renderizarProdutos(document.getElementById("cards"),itens);
      document.getElementById("resultado").textContent=`${itens.length} produto(s) encontrado(s)`;

      // Marca a categoria escolhida na barra.
      abas.forEach(aba=>{
        const ativa=aba.dataset.categoria===categoriaAtual;
        aba.classList.toggle("ativo",ativa);
        if(ativa) aba.setAttribute("aria-current","true"); else aba.removeAttribute("aria-current");
      });
    };
    const inicial=new URLSearchParams(location.search).get("categoria");
    if(abas.some(aba=>aba.dataset.categoria===inicial)) categoriaAtual=inicial;
    abas.forEach(aba=>aba.addEventListener("click",e=>{
      e.preventDefault();
      categoriaAtual=aba.dataset.categoria;
      aplicarFiltros();
    }));
    aplicarFiltros();
  }
  const detalhe=document.getElementById("produto-detalhe");
  if(detalhe) {
    const p=encontrarProduto(new URLSearchParams(location.search).get("id"));
    if(p) detalhe.innerHTML=p.detalhe();
    else detalhe.innerHTML='<div class="nao-encontrado"><h1>Produto não encontrado</h1><p>O item solicitado não existe ou o link está incorreto.</p><a class="btn" href="produtos.html">Ver produtos</a></div>';
  }
  const checkout=document.getElementById("checkout");
  if(checkout) checkout.addEventListener("click",()=>{if(!carrinho.itens.length){alert("Adicione produtos ao carrinho primeiro.");return;}alert("Esta é uma demonstração. Para receber pedidos, é necessário integrar um meio de pagamento ou atendimento.");});
});
