const botao = document.getElementById("btnComecar");

const audio = document.getElementById("somInicio");

botao.addEventListener("click", () => {

    audio.play();

    audio.onended = () => {

        window.location.href = "checklist.html";


    };

    

});

const botao2 = document.getElementById("btnComecar2");

const audio2 = document.getElementById("somInicio");

botao2.addEventListener("click", () => {

    audio2.play();

    audio2.onended = () => {

        window.location.href = "checklist2.html";


    };

    

});


