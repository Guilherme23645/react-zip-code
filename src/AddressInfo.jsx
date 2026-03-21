const AddressInfo = ({ address }) => {
  return (
    <div>
      <p>Endereço: {address.logradouro}</p>
      <p>Bairro: {address.bairro}</p>
      <p>Cidade: {address.localidade}</p>
      <p>Estado: {address.uf}</p>
    </div>
  );
};

export default AddressInfo;