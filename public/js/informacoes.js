const SENHA = "554922";

async function carregarTabela() {
  const tabelaBody = document.getElementById("tabela-body");
  tabelaBody.innerHTML = "";

  const resposta = await fetch("/api/metas", {
    headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
  });
  const dadosSalvos = await resposta.json();

  dadosSalvos.forEach((linha, index) => {
    const novaLinha = document.createElement("tr");
    novaLinha.setAttribute("data-id", linha.id);
    novaLinha.innerHTML = `
      <td>${index + 1}</td>
      <td>${linha.acao}</td>
      <td>${linha.prazo}</td>
      <td>${linha.executor}</td>
      <td>${linha.responsavel}</td>
      <td>${linha.status ? "Concluído" : "Pendente"}</td>
      <td>
        <button class="edit-btn"><i class="bi bi-pencil-square"></i></button>
        <button class="delete-btn"><i class="bi bi-trash3-fill"></i></button>
      </td>
    `;
    tabelaBody.appendChild(novaLinha);
  });

  adicionarEventos();
}

function adicionarEventos() {
  editButtonsFunction();
  deleteButtonsFunction();
}

function editButtonsFunction() {
  document.querySelectorAll(".edit-btn").forEach(button => {
    button.onclick = function () {
      const row = button.closest("tr");
      const cells = row.querySelectorAll("td");
      for (let i = 1; i <= 4; i++) {
        const valor = cells[i].innerText;
        cells[i].innerHTML = `<input type="text" value="${valor}">`;
      }
      const valorStatus = cells[5].innerText === "Concluído" ? "true" : "false";
      cells[5].innerHTML = `
        <select>
          <option value="false" ${valorStatus === "false" ? "selected" : ""}>Pendente</option>
          <option value="true" ${valorStatus === "true" ? "selected" : ""}>Concluído</option>
        </select>
      `;
      button.innerHTML = '<i class="bi bi-check2-square"></i>';
      button.classList.replace("edit-btn", "save-btn");

      button.onclick = async function () {
        const id = row.getAttribute("data-id");
        const cells = row.querySelectorAll("td");
        const linhaAtualizada = {
          acao: cells[1].querySelector("input").value,
          prazo: cells[2].querySelector("input").value,
          executor: cells[3].querySelector("input").value,
          responsavel: cells[4].querySelector("input").value,
          status: cells[5].querySelector("select").value === "true"
        };
        await fetch(`/api/metas/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem('token')
          },
          body: JSON.stringify(linhaAtualizada)
        });
        carregarTabela();
      };
    };
  });
}

function deleteButtonsFunction() {
  document.querySelectorAll(".delete-btn").forEach(button => {
    button.onclick = async function () {
      const row = button.closest("tr");
      const id = row.getAttribute("data-id");

      await fetch(`/api/metas/${id}`, {
        method: "DELETE",
        headers: { "Authorization": "Bearer " + localStorage.getItem('token') }
      });
      carregarTabela();
    };
  });
}

function addNewRow() {
  const tabelaBody = document.getElementById("tabela-body");
  const numeroLinhas = tabelaBody.rows.length + 1;

  const novaLinha = document.createElement("tr");
  novaLinha.innerHTML = `
    <td>${numeroLinhas}</td>
    <td><input type="text" placeholder="Ação" /></td>
    <td><input type="text" placeholder="Prazo" /></td>
    <td><input type="text" placeholder="Executor" /></td>
    <td><input type="text" placeholder="Responsável" /></td>
    <td>Pendente</td>
    <td><button class="save-btn"><i class="bi bi-check2-square"></i></button></td>
  `;
  tabelaBody.appendChild(novaLinha);

  novaLinha.querySelector(".save-btn").onclick = async () => {
    const inputs = novaLinha.querySelectorAll("input");
    const novaMeta = {
      acao: inputs[0].value,
      prazo: inputs[1].value,
      executor: inputs[2].value,
      responsavel: inputs[3].value,
      status: false
    };

    await fetch("/api/metas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem('token')
      },
      body: JSON.stringify(novaMeta)
    });
    carregarTabela();
  };
}

function filtrarTabela() {
  const termo = document.getElementById("filtro-nome").value.toLowerCase();
  const linhas = document.querySelectorAll("#tabela-body tr");
  linhas.forEach(linha => {
    const nome = linha.cells[3].innerText.toLowerCase();
    linha.style.display = nome.includes(termo) ? "" : "none";
  });
}

window.onload = function () {
  carregarTabela();
  document.querySelector(".add_new").addEventListener("click", addNewRow);
  document.getElementById("filtro-nome").addEventListener("input", filtrarTabela);
};
