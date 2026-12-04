/* Carregamento e desenhos de reserva para os sprites. */
const IMG = {};

function spriteReserva(nome){
    if (nome === 'catrun' || nome === 'caramelo' || nome === 'cristo') return null;
    const tela = document.createElement('canvas');
    const cachorro = /^dog[1-5]$/.test(nome);
    const gato = nome.startsWith('cat_');
    tela.width = cachorro ? 71 : gato ? 24 : 32;
    tela.height = cachorro ? 62 : gato ? 26 : 32;
    const ctx = tela.getContext('2d');
    const bloco = (cor, x, y, w, h) => {
        ctx.fillStyle = cor;
        ctx.fillRect(x, y, w, h);
    };

    if (gato){
        const pelo = {
            cat_banguela:'#4b475d', cat_branco:'#fff3ef', cat_luke:'#adacb2',
            cat_poseidon:'#ff8a47', cat_siames:'#d4ab84', cat_sabio:'#e4dbef'
        }[nome];
        bloco('#21172d', 4, 6, 17, 19);
        bloco('#21172d', 5, 1, 5, 9);
        bloco('#21172d', 15, 1, 5, 9);
        bloco(pelo, 6, 3, 3, 7);
        bloco(pelo, 16, 3, 3, 7);
        bloco(pelo, 6, 8, 13, 15);
        bloco(pelo, 2, 18, 5, 4);
        bloco('#9ee875', 8, 11, 2, 3);
        bloco('#9ee875', 15, 11, 2, 3);
        bloco('#ff9ca9', 12, 15, 2, 2);
    } else if (cachorro){
        bloco('#332039', 5, 22, 50, 29);
        bloco('#a46143', 8, 25, 45, 21);
        bloco('#a46143', 42, 11, 22, 24);
        bloco('#7b453d', 51, 7, 11, 16);
        bloco('#e95c69', 56, 19, 5, 4);
        bloco('#38203a', 61, 25, 8, 5);
        for (const x of [10, 24, 39, 54]) bloco('#673744', x, 44, 8, 17);
    } else if (nome === 'plane'){
        bloco('#453068', 1, 13, 30, 8);
        bloco('#f7e9ff', 3, 11, 24, 8);
        bloco('#c58bff', 12, 5, 8, 7);
        bloco('#c58bff', 12, 19, 8, 7);
        bloco('#21172d', 8, 22, 4, 6);
        bloco('#21172d', 22, 22, 4, 6);
    } else {
        bloco('#4a1380', 3, 2, 26, 27);
        bloco('#c58bff', 5, 4, 22, 23);
        bloco(nome === 'yarn' ? '#ffc83d' : '#7d32b8', 7, 6, 18, 19);
        ctx.fillStyle = '#fff0d2';
        ctx.font = 'bold 19px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(nome === 'yarn' ? '≈' : '5', 16, 23);
    }
    return tela;
}

function carregarSprite(nome, src){
    return new Promise(resolve => {
        const imagem = new Image();
        const finalizar = (erro) => {
            clearTimeout(limite);
            imagem.onload = imagem.onerror = null;
            if (!erro) IMG[nome] = imagem;
            else {
                console.warn('[Is Five Cats] Sprite ' + nome + ': ' + erro + ' Usando desenho de reserva.');
                IMG[nome] = spriteReserva(nome);
            }
            resolve();
        };
        const limite = setTimeout(() => finalizar('Tempo de carregamento excedido.'), 6000);

        imagem.onload = () => {
            // A troca de paleta e a animação recortam e leem pixels destas imagens.
            if (nome === 'catrun' || nome === 'dog1' || nome === 'caramelo'){
                const [w, h] = nome === 'catrun' ? [264, 44] : nome === 'dog1' ? [71, 62] : [992, 100];
                if (imagem.width !== w || imagem.height !== h){
                    finalizar('Dimensões esperadas: ' + w + '×' + h + '.');
                    return;
                }
            }
            if (nome === 'catrun' || nome === 'dog1'){
                const tela = document.createElement('canvas');
                const ctx = tela.getContext('2d');
                try {
                    ctx.drawImage(imagem, 0, 0);
                    ctx.getImageData(0, 0, 1, 1);
                } catch {
                    finalizar('O navegador bloqueou a leitura dos pixels. Use PNG incorporado em file:// ou um PNG servido pelo mesmo endereço em HTTP.');
                    return;
                }
            }
            finalizar();
        };
        imagem.onerror = () => finalizar(src.startsWith('data:') ? 'PNG incorporado inválido.' : 'Arquivo indisponível: ' + src + '.');
        imagem.src = src;
    });
}

function loadAssets(){
    return Promise.all(Object.entries(SPRITES).map(([nome, src]) => carregarSprite(nome, src)));
}

function spr(im, x, y, w, h){
    g.imageSmoothingEnabled = false;
    g.drawImage(im, x, y, w, h);
}

function drawImg(nome, cx, cy, h){
    const im = IMG[nome];
    if (!im) return;
    const w = h * im.width / im.height;
    spr(im, Math.round(cx - w / 2), Math.round(cy - h / 2), w, h);
}
