const categorias = [

{
    nome: "BOX BANHEIRO",

    itens: [

        { nome: "Altura", especificacao: "Tamanho" },
        { nome: "Largura", especificacao: "Tamanho" },
        { nome: "Vao entre medidas", especificacao: "Tamanho" },
        { nome: "Tipo de vidro", especificacao: "Tipo" },
        { nome: "Quantidade de vidro", especificacao: "Quantidade" },
        { nome: "Valor dos Vidros", especificacao: "Valor" },
        { nome: "Pelicula", especificacao: "Tamanho" },
        { nome: "Puxador", especificacao: "Valor" },
        { nome: "Dobradicas", especificacao: "Quantidade" },
        { nome: "Dobradicas", especificacao: "Valor" },
        { nome: "Kit ferragens", especificacao: "Valor"}

    ]
},

,

{
    nome: "Modulo JANELAS",

    itens: [

       { nome: "Altura", especificacao: "Tamanho" },
        { nome: "Largura", especificacao: "Tamanho" },
        { nome: "Vao entre medidas", especificacao: "Tamanho" },
        { nome: "Tipo de vidro", especificacao: "Tipo" },
        { nome: "Quantidade de vidro", especificacao: "Quantidade" },
        { nome: "Valor dos Vidros", especificacao: "Valor" },
        { nome: "Pelicula", especificacao: "Tamanho" },
        { nome: "Puxador", especificacao: "Valor" },
        { nome: "Dobradicas", especificacao: "Quantidade" },
        { nome: "Dobradicas", especificacao: "Valor" },
        { nome: "Kit ferragens", especificacao: "Valor"}
    ]
},

{
    nome: "Modulo espelho",

    itens: [

      { nome: "Altura", especificacao: "Tamanho" },
        { nome: "Largura", especificacao: "Tamanho" },
        { nome: "Vao entre medidas", especificacao: "Tamanho" },
    ]
},

{
    nome: "Valores Finais",

    itens: [

        { nome: "Transporte & Locomocao", especificacao: "Valor" },
        { nome: "Mao de obra", especificacao: "Valor" },
        { nome: "Desconto", especificacao: false },
        { nome: "Valor do desconto", especificacao: "Valor" },
        

    ]
}

];

const checklist = document.getElementById("checklist");

categorias.forEach(categoria => {

    const bloco = document.createElement("div");

    bloco.className = "categoria";

    bloco.innerHTML = `<h2>${categoria.nome}</h2>`;

    categoria.itens.forEach(item => {

        const linha = document.createElement("div");

        linha.className = "item";

        let html = `
            <label>
                <input type="checkbox" class="check-item">
                ${item.nome}
            </label>
        `;

        if(item.especificacao){

            html += `
                <input
                    type="text"
                    placeholder="${item.especificacao}">
            `;

        }

        linha.innerHTML = html;

        bloco.appendChild(linha);

    });

    checklist.appendChild(bloco);

});

const barra = document.getElementById("barra");

const texto = document.getElementById("textoProgresso");

function atualizarProgresso(){

    const checks = document.querySelectorAll(".check-item");

    const total = checks.length;

    let marcados = 0;

    checks.forEach(check => {

        if(check.checked){

            marcados++;

        }

    });

    const porcentagem = Math.round((marcados / total) * 100);

    barra.style.width = porcentagem + "%";

    texto.innerHTML = `${marcados} de ${total} itens concluídos (${porcentagem}%)`;

}

document.addEventListener("change", function(e){

    if(e.target.classList.contains("check-item")){

        atualizarProgresso();

    }

});

atualizarProgresso();

document.getElementById("finalizar").addEventListener("click", gerarPDF);

categorias.forEach(categoria => {

    // ...todo o seu código...

});

// Quando clicar no botão FINALIZAR,
// chama a função gerarPDF()
document.getElementById("finalizar").addEventListener("click", gerarPDF);
function gerarPDF() {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    let y = 20;

    // ===============================
    // DADOS DA LOJA
    // ===============================

    const campos = document.querySelectorAll(".dados input");

    const loja = campos[0].value;
    const analista = campos[1].value;
   

    const data = new Date().toLocaleDateString("pt-BR");

    // ===============================
    // TÍTULO
    // ===============================

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);

    pdf.text("ORCAMENTO APOLLO VIDROS", 105, y, {
        align: "center"
    });

    y += 10;

    pdf.setLineWidth(0.5);
    pdf.line(15, y, 195, y);

    y += 8;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    pdf.text(`Loja: ${loja}`, 15, y);
    pdf.text(`Data: ${data}`, 140, y);

    y += 6;

    pdf.text(`Analista: ${analista}`, 15, y);

    y += 6;

   


    const blocos = document.querySelectorAll(".categoria");

    blocos.forEach(bloco => {

        pdf.setFillColor(45, 45, 45);

        pdf.rect(15, y - 5, 180, 8, "F");

        pdf.setTextColor(255,255,255);

        pdf.setFont("helvetica","bold");

        pdf.text(
            bloco.querySelector("h2").innerText,
            18,
            y
        );

        pdf.setTextColor(0,0,0);

        y += 10;

        const itens = bloco.querySelectorAll(".item");

        itens.forEach(item => {

            const check = item.querySelector('input[type="checkbox"]');

            const nome = item.querySelector("label").innerText.trim();

            const especificacao = item.querySelector('input[type="text"]');

            // CONTINUA NA PRÓXIMA PARTE...

                        // Define a cor do check
            if (check.checked) {

                pdf.setTextColor(0, 150, 0);
                pdf.text("■", 18, y);

            } else {

                pdf.setTextColor(150, 150, 150);
                pdf.text("□", 18, y);

            }

            // Nome do item
            pdf.setTextColor(0, 0, 0);
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(10);

            pdf.text(nome, 25, y);

            y += 5;

            // Especificação (caso exista)
            if (especificacao && especificacao.value.trim() !== "") {

                pdf.setFontSize(9);
                pdf.setTextColor(80, 80, 80);

                pdf.text(
                    especificacao.placeholder + ":",
                    30,
                    y
                );

                y += 4;

                pdf.setTextColor(0, 0, 0);

                pdf.text(
                    especificacao.value,
                    38,
                    y
                );

                y += 5;

            }

            // Espaço entre itens
            y += 2;

            // Nova página se necessário
            if (y >= 265) {

                pdf.addPage();

                y = 20;

            }

        });

        y += 4;

        pdf.setDrawColor(220);

        pdf.line(15, y, 195, y);

        y += 8;

    });

    // ===============================
    // RODAPÉ
    // ===============================

    pdf.setDrawColor(180);

    pdf.line(15, 275, 195, 275);

    pdf.setFontSize(9);

    pdf.setTextColor(120);

    pdf.text(
        "Documento gerado automaticamente",
        105,
        282,
        {
            align: "center"
        }
    );

    // ===============================
    // A LOGO SERÁ ADICIONADA
    // NA PRÓXIMA ETAPA
    // ===============================

    // ===============================
// LOGO NO RODAPÉ
// ===============================

const logo = new Image();

logo.src = "img/logo.png";

logo.onload = function () {

    // Centraliza a logo
    pdf.addImage(
        logo,
        "PNG",
        82,      // posição X
        255,     // posição Y
        25,      // largura
        25       // altura
    );

    pdf.setFontSize(8);

    pdf.setTextColor(120);

    pdf.text(
        "Documento gerado automaticamente",
        105,
        295,
        {
            align: "center"
        }
    );

    pdf.save("Checklist_Implantacao.pdf");

};

// Caso a imagem não carregue
logo.onerror = function(){

    pdf.save("Checklist_Implantacao.pdf");

};

}
    




