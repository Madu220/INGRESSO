function EnviarFormulario() {
      console.log("Apertou o botão");

      var ingresso = new Object();
      ingresso.nome = document.getElementById("nome").value;
      ingresso.sobrenome = document.getElementById("sobrenome").value;
      ingresso.nascimento = document.getElementById("nascimento").value;
      ingresso.rg = document.getElementById("rg").value;
      ingresso.cpf = document.getElementById("cpf").value;
      ingresso.nacionalidade = document.getElementById("nacionalidade").value;
      ingresso.naturalidade = document.getElementById("naturalidade").value;
      ingresso.altura = document.getElementById("altura").value;
      ingresso.peso = document.getElementById("peso").value;
      ingresso.evento = document.getElementById("evento").value;
      ingresso.tipoIngresso = document.getElementById("tipo").value;
      ingresso.dataEvento = document.getElementById("data").value;
      ingresso.pagamento = document.getElementById("pagamento").value;

      var meuJSON = JSON.stringify(ingresso);

      console.log(meuJSON);
      console.log(ingresso.valueOf());
    }