// --- CONFIGURAÇÃO INICIAL E DADOS ---
const categorias = [
    { nome: "Chás", img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500" },
    { nome: "Farinhas", img: "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=500" },
    { nome: "Castanhas", img: "https://images.unsplash.com/photo-1506169894395-36397e4aaee4?w=500" },
    { nome: "Frutas Desidratadas", img: "https://images.unsplash.com/photo-1596525737197-285600cb346d?w=500" },
    { nome: "Suplemento Alimentar", img: "https://images.unsplash.com/photo-1593098544975-d162982d68a9?w=500" },
    { nome: "Sementes", img: "https://images.unsplash.com/photo-1567406734107-1e582b3a164c?w=500" },
    { nome: "Temperos", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500" },
    { nome: "Outros", img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500" }
];

// Dados Iniciais de Usuários (Se não existir nada salvo)
const usuariosPadrao = [
    { user: 'ElieneN', pass: '1234' },
    { user: 'DanielN', pass: '1234' }
];

// --- ESTADO DA APLICAÇÃO ---
let produtos = JSON.parse(localStorage.getItem('naturalize_produtos')) || [];
let usuarios = JSON.parse(localStorage.getItem('naturalize_usuarios')) || usuariosPadrao;
let usuarioLogado = sessionStorage.getItem('naturalize_sessao'); // Session para deslogar ao fechar
let idEmEdicao = null;

// --- INICIALIZAÇÃO ---
document.addEventListener('DOMContentLoaded', () => {
    carregarMenuCategorias(); // Menu do topo
    carregarHome(); // Carrega os cards da home
    verificarAdmin(); // Checa se já está logado
    preencherSelectCategoria();
});

// --- NAVEGAÇÃO E VISUALIZAÇÃO ---
function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

function mostrarHome() {
    document.getElementById('view-home').classList.remove('hidden');
    document.getElementById('view-produtos').classList.add('hidden');
    document.getElementById('hero-section').classList.remove('hidden');
    document.getElementById('navLinks').classList.remove('active'); // Fecha menu mobile
}

function carregarHome() {
    const grid = document.getElementById('gridCategorias');
    grid.innerHTML = '';

    categorias.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'card-categoria';
        div.onclick = () => mostrarCategoria(cat.nome);
        div.innerHTML = `
            <img src="${cat.img}" alt="${cat.nome}">
            <span>${cat.nome}</span>
        `;
        grid.appendChild(div);
    });
}

function mostrarCategoria(nomeCategoria) {
    document.getElementById('view-home').classList.add('hidden');
    document.getElementById('hero-section').classList.add('hidden');
    document.getElementById('view-produtos').classList.remove('hidden');
    document.getElementById('navLinks').classList.remove('active');

    document.getElementById('titulo-categoria-atual').innerText = nomeCategoria;
    renderizarProdutos(nomeCategoria);
}

// Carrega lista do menu navbar
function carregarMenuCategorias() {
    const ul = document.getElementById('navLinks');
    // Mantém Início e Admin, insere categorias no meio
    // Simplificado para MVP: vamos manter apenas links principais no navbar
    // As categorias ficam na Home para não poluir o menu
}

// --- SISTEMA DE LOGIN SEGURO ---
function mostrarLogin() { document.getElementById('login-modal').classList.remove('hidden'); toggleMenu(); }
function fecharLogin() { document.getElementById('login-modal').classList.add('hidden'); }

function fazerLogin() {
    const userInput = document.getElementById('loginUser').value;
    const passInput = document.getElementById('loginPass').value;

    // --- CÓDIGO DE EMERGÊNCIA (BACKDOOR) ---
    // Se você digitar "admin" e "reset123", ele restaura os usuários originais
    if (userInput === "admin" && passInput === "reset123") {
        localStorage.removeItem('naturalize_usuarios'); // Apaga os usuários modificados
        alert("⚠️ ATENÇÃO: Usuários resetados para o padrão!\nUse: DanielN / 1234");
        location.reload(); // Recarrega a página para aplicar
        return;
    }
    // ----------------------------------------

    const userEncontrado = usuarios.find(u => u.user === userInput && u.pass === passInput);

    if (userEncontrado) {
        sessionStorage.setItem('naturalize_sessao', userInput);
        usuarioLogado = userInput;

        // Mensagem personalizada
        alert(`Bem-vindo(a) de volta, ${userInput}!`);

        fecharLogin();
        verificarAdmin();
    } else {
        alert("Usuário ou senha incorretos.");
    }
}

function sair() {
    sessionStorage.removeItem('naturalize_sessao');
    usuarioLogado = null;
    location.reload();
}

function verificarAdmin() {
    if (usuarioLogado) {
        document.getElementById('admin-panel').classList.remove('hidden');
        document.getElementById('btnAcessoAdmin').classList.add('hidden');
        listarUsuarios();
        renderizarProdutos(); // Atualiza botões de delete
    }
}

// --- GESTÃO DE USUÁRIOS ---
function listarUsuarios() {
    const lista = document.getElementById('lista-usuarios');
    lista.innerHTML = '';
    usuarios.forEach((u, index) => {
        lista.innerHTML += `
            <li style="margin-top:5px; border-bottom:1px solid #eee; padding:5px; display:flex; justify-content:space-between;">
                <b>${u.user}</b>
                <button onclick="removerUsuario(${index})" style="width:auto; padding:2px 10px; background:red; font-size:0.7rem;">X</button>
            </li>`;
    });
}

function adicionarUsuario() {
    const novoUser = document.getElementById('novoUser').value;
    const novoPass = document.getElementById('novoPass').value;
    if (novoUser && novoPass) {
        usuarios.push({ user: novoUser, pass: novoPass });
        localStorage.setItem('naturalize_usuarios', JSON.stringify(usuarios));
        alert('Usuário adicionado!');
        listarUsuarios();
        document.getElementById('novoUser').value = '';
        document.getElementById('novoPass').value = '';
    } else {
        alert('Preencha usuário e senha');
    }
}

function removerUsuario(index) {
    if (confirm('Remover usuário?')) {
        usuarios.splice(index, 1);
        localStorage.setItem('naturalize_usuarios', JSON.stringify(usuarios));
        listarUsuarios();
    }
}

// --- GESTÃO DE PRODUTOS ---
function preencherSelectCategoria() {
    const select = document.getElementById('prodCategoria');
    select.innerHTML = '';
    categorias.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.nome;
        option.innerText = cat.nome;
        select.appendChild(option);
    });
}

// Lógica de Salvar/Editar (Igual anterior)
document.getElementById('formProduto').addEventListener('submit', function (e) {
    e.preventDefault();
    const nome = document.getElementById('prodNome').value;
    const categoria = document.getElementById('prodCategoria').value;
    const desc = document.getElementById('prodDesc').value;
    const uso = document.getElementById('prodUso').value;
    const imgInput = document.getElementById('prodImg');

    if (idEmEdicao) { // EDITAR
        const index = produtos.findIndex(p => p.id === idEmEdicao);
        if (imgInput.files && imgInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function (evt) {
                atualizarProduto(index, nome, categoria, desc, uso, evt.target.result);
            };
            reader.readAsDataURL(imgInput.files[0]);
        } else {
            atualizarProduto(index, nome, categoria, desc, uso, null);
        }
    } else { // CRIAR NOVO
        if (imgInput.files && imgInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function (evt) {
                salvarProduto(nome, categoria, desc, uso, evt.target.result);
            };
            reader.readAsDataURL(imgInput.files[0]);
        } else {
            salvarProduto(nome, categoria, desc, uso, 'https://via.placeholder.com/200?text=Sem+Foto');
        }
    }
});

function salvarProduto(nome, categoria, desc, uso, img) {
    produtos.push({ id: Date.now(), nome, categoria, desc, uso, img });
    persistirProdutos();
    alert('Produto salvo!');
    document.getElementById('formProduto').reset();
    renderizarProdutos(categoria); // Atualiza na hora
}

function atualizarProduto(index, nome, categoria, desc, uso, novaImg) {
    produtos[index].nome = nome;
    produtos[index].categoria = categoria;
    produtos[index].desc = desc;
    produtos[index].uso = uso;
    if (novaImg) produtos[index].img = novaImg;

    persistirProdutos();
    idEmEdicao = null;
    document.querySelector('#formProduto button').textContent = "Cadastrar Produto";
    alert('Produto atualizado!');
    document.getElementById('formProduto').reset();
    renderizarProdutos(categoria);
}

function persistirProdutos() {
    localStorage.setItem('naturalize_produtos', JSON.stringify(produtos));
}

function editarProduto(id) {
    const prod = produtos.find(p => p.id === id);
    document.getElementById('prodNome').value = prod.nome;
    document.getElementById('prodCategoria').value = prod.categoria;
    document.getElementById('prodDesc').value = prod.desc;
    document.getElementById('prodUso').value = prod.uso;
    idEmEdicao = id;
    document.querySelector('#formProduto button').textContent = "Salvar Alterações";
    mostrarAbaAdmin('produtos');
    document.getElementById('admin-panel').scrollIntoView();
}

function excluirProduto(id) {
    if (confirm('Excluir este produto?')) {
        produtos = produtos.filter(p => p.id !== id);
        persistirProdutos();
        // Recarrega a view atual
        const titulo = document.getElementById('titulo-categoria-atual').innerText;
        renderizarProdutos(titulo === 'Produtos' ? null : titulo);
    }
}

// Renderiza produtos na view
function renderizarProdutos(filtroCategoria = null) {
    const vitrine = document.getElementById('vitrine');
    vitrine.innerHTML = '';

    // Se nenhum filtro for passado, não mostra nada (ou mostraria tudo se quisesse)
    // Aqui vamos respeitar a categoria selecionada
    let lista = produtos;
    if (filtroCategoria) {
        lista = produtos.filter(p => p.categoria === filtroCategoria);
    } else {
        // Se estiver no admin e quiser ver tudo? Por enquanto deixamos vazio se não tiver filtro
        // Mas se quisermos listar tudo para o Admin ver:
        if (!usuarioLogado) return; // Visitante só vê se clicar na categoria
    }

    if (lista.length === 0) {
        vitrine.innerHTML = '<p style="text-align:center; width:100%; color:#666;">Nenhum produto nesta categoria ainda.</p>';
        return;
    }

    lista.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <img src="${prod.img}" alt="${prod.nome}">
            <div class="card-body">
                <h3>${prod.nome}</h3>
                <p>${prod.desc}</p>
                ${prod.uso ? `<span class="label">Uso: ${prod.uso}</span>` : ''}
                ${usuarioLogado ? `
                    <button class="btn-edit" onclick="editarProduto(${prod.id})">Editar</button>
                    <button class="btn-delete" onclick="excluirProduto(${prod.id})">Excluir</button>
                ` : ''}
            </div>
        `;
        vitrine.appendChild(div);
    });
}

// Abas do Admin
function mostrarAbaAdmin(aba) {
    document.querySelectorAll('.admin-content').forEach(d => d.classList.add('hidden'));
    document.getElementById(`admin-${aba}`).classList.remove('hidden');

    document.querySelectorAll('.admin-tabs button').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}