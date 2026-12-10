const catalagoProdutos = [
    {
        imagem: "assets/images/celulares/iphone.png",
        produto: 'iPhone 17 Pro Max',
        descricao: '256GB, 12GB de RAM, chip A19 Pro, tela OLED de 6,9"',
        tipo: 'Smartphone',
        data: '19/09/2025',
        preco: 'R$9875,86'
    },
    {
        imagem: "assets/images/celulares/Samsungs26.png",
        produto: 'Samsung Galaxy S25 Ultra',
        descricao: '256GB, 12GB de RAM, Snapdragon 8 Elite, tela AMOLED de 6,9"',
        tipo: 'Smartphone',
        data: '07/02/2025',
        preco: 'R$8499'
    },
    {
        imagem: "assets/images/celulares/OnePlus13.png",
        produto: 'OnePlus 13',
        descricao: '256GB, 12GB de RAM, Snapdragon 8 Elite, tela AMOLED de 6,82"',
        tipo: 'Smartphone',
        data: '10/01/2025',
        preco: 'R$5499'
    },
    {
        imagem: "assets/images/celulares/NothingPhone.png",
        produto: 'Nothing Phone (3)',
        descricao: '256GB, 12GB de RAM, Snapdragon 8s Gen 4, tela AMOLED de 6,67"',
        tipo: 'Smartphone',
        data: '15/07/2025',
        preco: 'R$5299'
    },

    {
        imagem: "assets/images/consoles/PS5Pro.png",
        produto: 'PlayStation 5 Pro',
        descricao: '2TB de SSD, 16GB de RAM, GPU de 16,7 TFLOPs, saída 8K',
        tipo: 'Videogame',
        data: '07/11/2024',
        preco: 'R$6999'
    },
    {
        imagem: "assets/images/consoles/xboxX.png",
        produto: 'Xbox Series X',
        descricao: '1TB de SSD, 16GB de RAM, GPU de 12 TFLOPs, leitor 4K',
        tipo: 'Videogame',
        data: '10/11/2020',
        preco: 'R$4999'
    },
    {
        imagem: "assets/images/consoles/xboxS.png",
        produto: 'Xbox Series S',
        descricao: '512GB de SSD, 10GB de RAM, GPU de 4 TFLOPs, sem leitor',
        tipo: 'Videogame',
        data: '10/11/2020',
        preco: 'R$2799'
    },
    {
        imagem: "assets/images/consoles/switch2.png",
        produto: 'Nintendo Switch 2',
        descricao: '256GB, 12GB de RAM, tela LCD de 7,9", modo portátil e TV',
        tipo: 'Videogame',
        data: '05/06/2025',
        preco: 'R$4299'
    },

    {
        imagem: "assets/images/jogos/GOWR.png",
        produto: 'God of War Ragnarök',
        descricao: 'Ação e aventura, PS5, 1 jogador, mídia física',
        tipo: 'Jogo',
        data: '09/11/2022',
        preco: 'R$199,90'
    },
    {
        imagem: "assets/images/jogos/EldenRing.png",
        produto: 'Elden Ring',
        descricao: 'RPG de ação, PS5, 1 a 4 jogadores, mídia física',
        tipo: 'Jogo',
        data: '25/02/2022',
        preco: 'R$229,90'
    },
    {
        imagem: "assets/images/jogos/Zelda.png",
        produto: 'Zelda',
        descricao: 'Aventura, Nintendo Switch, 1 jogador, mídia física',
        tipo: 'Jogo',
        data: '12/05/2023',
        preco: 'R$349,90'
    },
    {
        imagem: "assets/images/jogos/Silksong.png",
        produto: 'Hollow Knight: Silksong',
        descricao: 'Aventura 2D, Nintendo Switch, 1 jogador, mídia digital',
        tipo: 'Jogo',
        data: '04/09/2025',
        preco: 'R$69,90'
    }
];
        const sectionCards = document.getElementById('container');
        const inputPesquisa = document.getElementById('texto');

        function criarProduto(produtos) {
            sectionCards.innerHTML = '';

            produtos.forEach(produtos => {
                const Caixa = document.createElement('article');
                const col = document.createElement('div');
                const Caixa_body = document.createElement('div');
                const Produto = document.createElement('p');
                const Titulo = document.createElement('h2');
                const img = document.createElement('img');
                const comprar = document.createElement('button');

                Titulo.textContent = produtos.produto
                Produto.innerHTML = `<br> ${produtos.descricao} <br> ${produtos.tipo} <br> ${produtos.data} <br>`;
                comprar.textContent = produtos.preco;

                
                img.src = produtos.imagem;

                col.classList.add("col");
                Caixa_body.classList.add("card-body", "d-flex", "flex-column");
                comprar.classList.add("btn", "btn-danger", "mt-auto");
                Caixa.classList.add("card", "h-100");
               
                Caixa_body.appendChild(Titulo);
                Caixa_body.appendChild(Produto);
                Caixa_body.appendChild(comprar);
                Caixa.appendChild(Caixa_body)
                Caixa.appendChild(img);
                col.appendChild(Caixa)
                sectionCards.appendChild(col);
            })
        }
        function pesquisar() {
            const produtoDesejado = texto.value.trim();

            const produtosCorrespondentes = catalagoProdutos.filter((produto) => {
                 return produto.produto.toLowerCase().includes(produtoDesejado.toLowerCase()) ||
                        produto.descricao.toLowerCase().includes(produtoDesejado.toLowerCase()) ||
                        produto.tipo.toLowerCase().includes(produtoDesejado.toLowerCase())

            })

            if (produtosCorrespondentes.length == 0) {
                sectionCards.innerHTML = '';

                const mensagem = document.createElement('P');
                let caixa = document.createElement('div')
                mensagem.textContent = 'Não há esse produto';

                caixa.classList.add('caixaNaoEncontrada');
                caixa.appendChild(mensagem)
                sectionCards.classList.add('containerCentralizado');
                sectionCards.appendChild(caixa);
                return;
            } else {
                criarProduto(produtosCorrespondentes);
                sectionCards.classList.remove('containerCentralizado');
            }
        }

        function pegarData(produto) {
            const [dia, mes, ano] = produto.data.split('/');
            return new Date(ano, mes - 1, dia);
        }
        function verificarData(ordem) {
           const copia = [...catalagoProdutos];

           copia.sort(function (a, b) {
             const dataA = pegarData(a);
             const dataB = pegarData(b);

             if (ordem == 'recentes') {
            return dataB - dataA;
        }
            if (ordem == 'antigos') {
            return dataA - dataB;
        }
    });

    criarProduto(copia);
    sectionCards.classList.remove('containerCentralizado');
}

function pegarPreco(produto) {
    const texto = produto.preco.replace('R$', '').replace(',', '.');
    return parseFloat(texto);
}

function verificarPreco(ordem) {
    const copia = [...catalagoProdutos];

    copia.sort(function (a, b) {
        const precoA = pegarPreco(a);
        const precoB = pegarPreco(b);

        if (ordem == 'caros') {
            return precoB - precoA;
        }
        if (ordem == 'baratos') {
            return precoA - precoB;
        }
    });

    criarProduto(copia);
    sectionCards.classList.remove('containerCentralizado');
}

        inputPesquisa.addEventListener('input', pesquisar);
        criarProduto(catalagoProdutos);



const som = new Audio("Assets/Sounds/iedurodrigues-duck-quack-112941.mp3");
const botoes = document.querySelectorAll(".btn-danger")

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
som.play()
  })
})