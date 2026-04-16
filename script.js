const projetos = [
  {
    nome: "Projeto 1",
    descricao: "Descrição do projeto 1",
    link: "#"
  },
  {
    nome: "Projeto 2",
    descricao: "Descrição do projeto 2",
    link: "#"
  }
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
  const div = document.createElement("div");
  div.className = "projeto";

  div.innerHTML = `
    <h3>${projeto.nome}</h3>
    <p>${projeto.descricao}</p>
    <a href="${projeto.link}">Ver projeto</a>
  `;

  lista.appendChild(div);
});