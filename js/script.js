function filtrarVagas() {
    var localidade = document.getElementById("localidade").value;
    var area = document.getElementById("area").value;
    var vagas = document.querySelectorAll(".vaga");

    vagas.forEach(function(vaga) {
        var localidadeVaga = vaga.getAttribute("data-localidade");
        var areaVaga = vaga.getAttribute("data-area");

        if ((localidade === "" || localidade === localidadeVaga) && 
            (area === "" || area === areaVaga)) {
            vaga.style.display = "block";
        } else {
            vaga.style.display = "none";
        }
    });
}
