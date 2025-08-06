import Info from './Info';

function Imagem() {
  return (
    <div>
      <img
        src="https://stackoverflow.design/assets/img/logos/so/logo-stackoverflow.svg"
        alt="Logo Stack Overflow"
      />
      <p className='imagem-descricao'><strong>#4</strong></p>
      <Info />
    </div>
  );
}

export default Imagem;