// ===============================
// PDF - CHECKLIST DE IMPLANTAÇÃO
// Parte 1
// ===============================

const botaoFinalizar = document.getElementById("finalizar");

botaoFinalizar.addEventListener("click", gerarPDF);

function gerarPDF() {

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
    });

    // ===============================
    // DADOS DA LOJA
    // ===============================

    const campos = document.querySelectorAll(".dados input");

    const loja = campos[0].value;
    const analista = campos[1].value;
    const field = campos[2].value;
    const responsavel = campos[3].value;

    // ===============================
    // DATA
    // ===============================

    const hoje = new Date();

    const data =
        hoje.toLocaleDateString("pt-BR") +
        " " +
        hoje.toLocaleTimeString("pt-BR");

    // ===============================
    // CABEÇALHO
    // ===============================

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);

    pdf.text("CHECKLIST DE IMPLANTAÇÃO", 105, 18, {
        align: "center"
    });

    pdf.setLineWidth(0.5);

    pdf.line(15, 23, 195, 23);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    pdf.text(`Loja: ${loja}`, 15, 32);

    pdf.text(`Analista: ${analista}`, 15, 38);

    pdf.text(`Field Service: ${field}`, 15, 44);

    pdf.text(`Responsável Loja: ${responsavel}`, 15, 50);

    pdf.text(`Data: ${data}`, 150, 32);

    // ===============================
    // INÍCIO DA CHECKLIST
    // ===============================

    let y = 60;

    const categorias = document.querySelectorAll(".categoria");

    categorias.forEach(categoria => {

        pdf.setFillColor(45, 45, 45);

        pdf.rect(15, y - 5, 180, 7, "F");

        pdf.setTextColor(255,255,255);

        pdf.setFont("helvetica","bold");

        pdf.text(
            categoria.querySelector("h2").innerText,
            18,
            y
        );

        pdf.setTextColor(0,0,0);

        y += 8;

        const itens = categoria.querySelectorAll(".item");

        itens.forEach(item => {

            const check =
                item.querySelector("input[type=checkbox]");

            const nome =
                item.querySelector("label").innerText.trim();

            const especificacao =
                item.querySelector("input[type=text]");

            // Os itens serão desenhados
            // na Parte 2

        });

    });

}