export default function ProdutoCard({ id, nome, preco, imagem, descricao, onDelete }) {
  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <div style={styles.imgContainer}>
        <img src={imagem} alt={nome} style={styles.img} />
      </div>

      <h2 style={styles.title}>{nome}</h2>
      <p style={styles.descricao}>{descricao}</p>
      <strong style={styles.preco}>R$ {preco}</strong>

      <button
        style={styles.btnExcluir}
        onClick={() => onDelete(id)}
      >
        Excluir
      </button>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    padding: "18px",
    borderRadius: "14px",
    border: "1px solid #ececec",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    width: "260px",
    minHeight: "420px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "0.2s"
  },

  imgContainer: {
    width: "100%",
    height: "160px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: "12px",
  },

  img: {
    maxWidth: "100%",
    maxHeight: "160px",
    objectFit: "contain"
  },

  title: {
    fontSize: "20px",
    marginBottom: "5px",
    color: "#222"
  },

  descricao: {
    flexGrow: 1,
    color: "#444",
    marginBottom: "10px"
  },

  preco: {
    marginBottom: "12px",
    display: "block",
    fontSize: "18px"
  },

  btnExcluir: {
    padding: "10px",
    background: "#ff4d4d",
    border: "none",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
    fontSize: "15px"
  }
};
