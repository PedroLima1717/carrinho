import styles from './Carrinho.module.css';

const Carrinho = ({ itens }) => {
  const valorTotal = itens.reduce((acumulador, item) => {
    return acumulador + (item.preco * item.quantidade);
  }, 0);

  return (
    <div className={styles.containerCarrinho}>
      <h2>Seu Carrinho</h2>
      
      <div className={styles.listaProdutos}>
        {itens.map((item) => (
          <div key={item.id} className={styles.cardItem}>
            <img 
              src={item.imagem} 
              alt={item.nome} 
              className={styles.fotoProduto} 
            />
            
            <div className={styles.infoProduto}>
              <h3>{item.nome}</h3>
              <p>Quantidade: {item.quantidade}</p>
            </div>

            {/* A classe cardItem usa space-between, então coloquei o subtotal aqui para alinhar à direita */}
            <div className={styles.precoBox}>
              R$ {(item.preco * item.quantidade).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalBox}>
        <h3>Total da Compra:</h3>
        <span className={styles.valorDestaque}>
          R$ {valorTotal.toFixed(2)}
        </span>
      </div>

      <button className={styles.botaoFinalizar}>
        Finalizar Compra
      </button>
    </div>
  );
};

export default Carrinho;