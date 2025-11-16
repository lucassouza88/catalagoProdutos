import { useEffect, useState } from "react";
import ProdutoCard from "../components/ProdutoCard";

export default function Home() {
  const [produtos, setProdutos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    nome: "",
    preco: "",
    descricao: "",
    imagem: ""
  });

  // =====================================
  // CARREGA DADOS DO localStorage (API fake)
  // =====================================
  useEffect(() => {
    setTimeout(() => {
      const produtosSalvos = localStorage.getItem("produtos");

      if (produtosSalvos) {
        setProdutos(JSON.parse(produtosSalvos));
      } else {
        setProdutos([]); // começa vazio
      }

      setLoading(false);
    }, 1000);
  }, []);

  // =====================================
  // SALVA AUTOMATICAMENTE NO localStorage
  // =====================================
  useEffect(() => {
    if (!loading) {
      localStorage.setItem("produtos", JSON.stringify(produtos));
    }
  }, [produtos, loading]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.nome || !form.preco || !form.descricao) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    const novoProduto = {
      id: Date.now(),
      ...form,
      preco: Number(form.preco)
    };

    const novaLista = [...produtos, novoProduto];
    setProdutos(novaLista); // salva no state

    localStorage.setItem("produtos", JSON.stringify(novaLista)); // salva no localStorage

    setForm({ nome: "", preco: "", descricao: "", imagem: "" });
  }

  // Remover produto
  function handleDelete(id) {
    const novaLista = produtos.filter((p) => p.id !== id);
    setProdutos(novaLista);
    localStorage.setItem("produtos", JSON.stringify(novaLista)); // atualiza localStorage
  }

  return (
    <div className="container">
      <h1>Catálogo de Produtos</h1>

      {loading && <p>Carregando produtos...</p>}

      <h2>Adicionar Produto</h2>

      <form onSubmit={handleSubmit} style={{ marginBottom: "40px" }}>
        <input
          type="text"
          name="nome"
          placeholder="Nome do produto"
          value={form.nome}
          onChange={handleChange}
        />

        <input
          type="number"
          name="preco"
          placeholder="Preço"
          value={form.preco}
          onChange={handleChange}
        />

        <input
          type="text"
          name="descricao"
          placeholder="Descrição"
          value={form.descricao}
          onChange={handleChange}
        />

        <input
          type="text"
          name="imagem"
          placeholder="URL da imagem (opcional)"
          value={form.imagem}
          onChange={handleChange}
        />

        <button type="submit">Cadastrar</button>
      </form>

      <div style={styles.grid}>
        {!loading &&
          produtos.map((prod) => (
            <ProdutoCard
              key={prod.id}
              id={prod.id}
              nome={prod.nome}
              preco={prod.preco}
              descricao={prod.descricao}
              imagem={prod.imagem}
              onDelete={handleDelete}
            />
          ))
        }
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "16px",
    justifyContent: "center",
    marginTop: "10px"
  }
};
