let produtos = JSON.parse(localStorage.getItem("stockpro") || "[]");

function cadastrar() {
    const codigoInput = document.getElementById("codigo");
    const nomeInput = document.getElementById("nome");
    const quantidadeInput = document.getElementById("quantidade");
    const prateleiraInput = document.getElementById("prateleira");
    const mensagem = document.getElementById("mensagem");

    const codigo = codigoInput.value.trim();
    const nome = nomeInput.value.trim();
    const quantidade = quantidadeInput.value;
    const prateleira = prateleiraInput.value;

    if (!codigo || !nome || quantidade === "" || Number(quantidade) < 0 || !Number.isInteger(Number(quantidade))) {
        mensagem.style.color = "#ef4444";
        mensagem.textContent = "Preencha todos os campos corretamente.";
        return;
    }

    if (produtos.some(p => p.codigo.toLowerCase() === codigo.toLowerCase())) {
        mensagem.style.color = "#ef4444";
        mensagem.textContent = "Código já cadastrado.";
        return;
    }

    produtos.push({ codigo, nome, quantidade: Number(quantidade), prateleira });
    salvarEMostrar();

    mensagem.style.color = "#16a34a";
    mensagem.textContent = "Produto cadastrado com sucesso!";

    codigoInput.value = "";
    nomeInput.value = "";
    quantidadeInput.value = "";
}

function excluir(codigo) {
    if (confirm("Deseja realmente remover este produto?")) {
        produtos = produtos.filter(p => p.codigo !== codigo);
        salvarEMostrar();
    }
}

function salvarEMostrar() {
    localStorage.setItem("stockpro", JSON.stringify(produtos));
    mostrar();
    pesquisar();
}

function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
}

function renderizarCard(p) {
    return `
        <div class="produto">
            <b>${escapar(p.nome)}</b><br>
            <small>Código:</small> ${escapar(p.codigo)}<br>
            <small>Prateleira:</small> <strong>${escapar(p.prateleira)}</strong><br>
            <small>Quantidade:</small> ${p.quantidade}<br>
            <button class="btn-danger" onclick="excluir('${escapar(p.codigo)}')">Excluir</button>
        </div>
    `;
}

function mostrar() {
    const lista = document.getElementById("lista");
    if (produtos.length === 0) {
        lista.innerHTML = "<p>Nenhum produto cadastrado.</p>";
        return;
    }
    lista.innerHTML = produtos.map(renderizarCard).join("");
}

function pesquisar() {
    const termo = document.getElementById("pesquisa").value.trim().toLowerCase();
    const resultado = document.getElementById("resultado");

    if (!termo) {
        resultado.innerHTML = "";
        return;
    }

    const encontrados = produtos.filter(p =>
        p.codigo.toLowerCase().includes(termo) ||
        p.nome.toLowerCase().includes(termo)
    );

    resultado.innerHTML = encontrados.map(renderizarCard).join("") || "<p>Nenhum produto encontrado.</p>";
}

mostrar();
  
