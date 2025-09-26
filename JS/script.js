const modal = document.querySelector('.modal-container');
const tbody = document.querySelector('tbody');
const sNome = document.querySelector('#m-nome');
const sDescricao = document.querySelector('#m-descricao');
const sImagem = document.querySelector('#m-imagem');
const preview = document.querySelector('#preview');
const btnSalvar = document.querySelector('#btnSalvar');
const sPreco = document.querySelector('#m-preco');

let itens;
let id;

function openModal(edit = false, index = 0) {
  modal.classList.add('active');

  modal.onclick = e => {
    if (e.target.className.indexOf('modal-container') !== -1) {
      modal.classList.remove('active');
    }
  };

  if (edit) {
    sNome.value = itens[index].nome;
    sDescricao.value = itens[index].funcao;
    preview.src = itens[index].imagem;
    preview.style.display = 'block';
    id = index;
  } else {
    sNome.value = '';
    sDescricao.value = '';
    sImagem.value = '';
    preview.style.display = 'none';
    preview.src = '';
  }
}

sImagem.addEventListener('change', () => {
  const file = sImagem.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      preview.src = e.target.result;
      preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }
});

function editItem(index) {
  openModal(true, index);
}

function deleteItem(index) {
  itens.splice(index, 1);
  setItensBD();
  loadItens();
}

function insertItem(item, index) {
  let tr = document.createElement('tr');
  tr.innerHTML = `
                <td>${item.nome}</td>
                <td>${item.funcao}</td>
                <td><img src="${item.imagem}" width="300" height="300"/></td>
                <td>R$ ${item.preco}</td>
                <td class="acao">
                    <button onclick="editItem(${index})"><i class='bx bx-edit'></i></button>
                </td>
                <td class="acao">
                    <button onclick="deleteItem(${index})"><i class='bx bx-trash'></i></button>
                </td>
            `;
  tbody.appendChild(tr);
}

btnSalvar.onclick = async e => {
  e.preventDefault();

  if (sNome.value == '' || sDescricao.value == '' || (!sImagem.files[0] && id === undefined)) {
    return;
  }

  const salvarDados = (imgBase64) => {
    if (id !== undefined) {
      itens[id].nome = sNome.value;
      itens[id].funcao = sDescricao.value;
      itens[id].imagem = imgBase64 || itens[id].imagem;
      itens[id].preco = sPreco.value;
    } else {
      itens.push({
        nome: sNome.value,
        funcao: sDescricao.value,
        imagem: imgBase64,
        preco: sPreco.value
      });
    }

    setItensBD();
    modal.classList.remove('active');
    loadItens();
    id = undefined;
  };

  if (sImagem.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      salvarDados(e.target.result);
    };
    reader.readAsDataURL(sImagem.files[0]);
  } else {
    salvarDados();
  }
};

function loadItens() {
  itens = getItensBD();
  tbody.innerHTML = '';
  itens.forEach((item, index) => {
    insertItem(item, index);
  });
}

const getItensBD = () => JSON.parse(localStorage.getItem('dbfunc')) ?? [];
const setItensBD = () => localStorage.setItem('dbfunc', JSON.stringify(itens));

loadItens();