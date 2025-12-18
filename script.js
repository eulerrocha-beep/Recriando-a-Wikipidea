// Aguarda todo o HTML da página ser carregado
document.addEventListener("DOMContentLoaded", () => {

  // Seleciona o campo de pesquisa pelo ID
  const input = document.getElementById("pesquisa");

  // Escuta quando alguma tecla é pressionada dentro do input
  input.addEventListener("keydown", (event) => {

    // Verifica se a tecla pressionada foi ENTER
    if (event.key === "Enter") {

      // Impede o comportamento padrão (ex: envio de formulário)
      event.preventDefault();

      // Captura o valor digitado no input
      let valor = input.value
        // Converte o texto para letras minúsculas
        .toLowerCase()
        // Remove espaços em branco no início e no fim
        .trim()
        // Normaliza caracteres acentuados
        .normalize("NFD")
        // Remove os acentos do texto
        .replace(/[\u0300-\u036f]/g, "");

      // Se o campo estiver vazio, encerra o código
      if (!valor) return;

      // Procura no HTML um elemento cujo ID seja igual ao texto digitado
      const destino = document.getElementById(valor);

      // Se o elemento for encontrado
      if (destino) {

        // Rola a página suavemente até o elemento encontrado
        destino.scrollIntoView({
          behavior: "smooth", // animação suave
          block: "start"      // alinha o topo da seção ao topo da tela
        });

      } else {
        // Caso nenhum elemento com esse ID seja encontrado
        alert("Seção não encontrada 😕");
      }
    }
  });
});