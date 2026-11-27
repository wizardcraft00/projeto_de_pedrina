const cabecalho = document.getElementById("cabecalho");
const header = document.querySelector(".cabecalho");

window.addEventListener("scroll", function(){
    if(window.scrollY > 0){
        cabecalho.style.backgroundColor = "#171522";
    }else{
        cabecalho.style.backgroundColor = "transparent"
    }
})
window.addEventListener("scroll", function(){
    if(window.scrollY > 10){
    header.classList.add("reduzido");
    }else{
    header.classList.remove("reduzido");
    }
})


class itens{
    constructor(n, p, i, e, d, id){
        this.nome = n;
        this.preco = p
        this.imagem = i
        this.estoque = e
        this.descricao = d
        this.id = id
    }

    card(){
        let article = document.createElement("article");
        article.innerHTML = `
            <div class = "card">
                <img src = "./imgs/${this.imagem}"
                alt = "${this.nome}"/>
                <h2>${this.nome}</h2>
                <p>${this.preco}</p>
                <p>${this.descricao}</p>
                <small>${this.estoque}</small>
                <br/>
                <a href="./detalhes.html?id=${this.id}">Ver produto</a>
            </div>
        `;
        return article;
    }

    detalhe(){
        return `    
            <div class="banner-principal">
                <div class = "banner-imagem">
                    <img src="./imgs/${this.imagem}"/>
                </div>
                <div class="banner-texto">
                    <h1>${this.nome}</h1>
                        <p>Preço: ${this.preco}</p>
                        <p>${this.descricao}</p>
                        <p>estoque: ${this.estoque}</p>
                        <a href="./index.html">voltar ao inicio</a>
                </div>
            </div>
        `
    }
}
const i1 = new itens("Teclado Mecânico RGB", "R$ 189,90", "teclado_mecanico.jpg", "12 em estoque", "Teclado mecânico com iluminação RGB para uma digitação precisa.", 1);
const i2 = new itens("Mouse Gamer RGB", "R$ 89,90", "mouse_gamer.jpg", "5 em estoque", "Mouse gamer com iluminação RGB e resposta precisa para suas partidas.", 2);
const i3 = new itens("Headset Gamer", "R$ 159,90", "headsetgamer.jpg", "23 em estoque", "Headset confortável com áudio imersivo para jogos e comunicação.", 3);
const i4 = new itens("Mousepad Gamer RGB", "R$ 69,90", "mousepad.jpg", "10 em estoque", "Mousepad com iluminação RGB e superfície ampla para movimentos precisos.", 4);

const lista = [i1, i2, i3, i4];


