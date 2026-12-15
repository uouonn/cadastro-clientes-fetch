//Seleciona os elementos da página
const clientes_cadastrados = document.querySelector("#ul_clientes");
const form_clientes = document.querySelector("#form_clientes");
const msg_vazio = document.querySelector("#msg_vazio");
const msg_cadastro = document.querySelector("#msg_cadastro");

//Cria o <li> na tela com os dados do cliente e o botão de excluir
function renderC(cliente) {
  const item = document.createElement("li");

  item.innerHTML = `ID do cliente: ${cliente.id}<br> Nome: ${cliente.name} <br>E-Mail: ${cliente.email} <button>Excluir</button>`;
  const btnRemove = item.querySelector("button");

  //Exclui na API e remove o item da tela se der certo
  btnRemove.addEventListener("click", () => {
    fetch(
      `https://6b20611c8adfc6ddf4fb584e.mockapi.io/clientes/${cliente.id}`,
      {
        method: "DELETE",
      },
    )
      .then((response) => {
        if (!response.ok) {
          window.alert("Erro ao excluir cliente da lista.");
          throw new Error("Erro ao excluir cliente da lista.");
        }
        item.remove();
        //Se não sobrou nenhum <li>, mostra o aviso de lista vazia de novo
        if (clientes_cadastrados.children.length === 0) {
          msg_vazio.style.display = "block";
        }
      })
      .catch((error) => {
        console.error("Erro: ", error);
      });
  });
  //Esconde o aviso de lista vazia assim que existe pelo menos um cliente
  msg_vazio.style.display = "none";
  clientes_cadastrados.appendChild(item);
}

//Busca os clientes já salvos assim que a página carrega, e cria um <li> pra cada um deles
fetch("https://6b20611c8adfc6ddf4fb584e.mockapi.io/clientes")
  .then((response) => {
    if (!response.ok) {
      window.alert("Erro na requisição.");
      throw new Error("Erro na requisição.");
    }
    return response.json();
  })
  .then((lista_cadastrados) => {
    lista_cadastrados
      .forEach((cliente) => {
        renderC(cliente);
      })
      .catch((error) => {
        console.error("Erro: ", error);
      });
  });

//Envia o o formulário e cadastra o novo cliente via POST
form_clientes.addEventListener("submit", (e) => {
  e.preventDefault(); //Evita que a página recarregue ao enviar
  const name = document.querySelector("#nome").value;
  const email = document.querySelector("#email").value;
  const inputN = document.querySelector("#nome");
  const inputE = document.querySelector("#email");

  //Impede o envio caso algum dos campos estiver vazio
  if (!name || !email) {
    return;
  }

  fetch("https://6b20611c8adfc6ddf4fb584e.mockapi.io/clientes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      email: email,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        window.alert("Erro ao adicionar cliente.");
        throw new Error("Erro ao adicionar cliente.");
      }
      return response.json();
    })
    .then((cliente) => {
      //Atualiza a lista, limpa os campos e mostra a confirmação
      renderC(cliente);
      inputN.value = "";
      inputE.value = "";
      inputN.focus();
      msg_cadastro.textContent = "Cliente cadastrado!";
    })
    .catch((error) => {
      console.error("Erro: ", error);
    });
});
