const AddressInfo = ({address}) => {
  return (
    <div>
      Endereço: {address.logradouro}<br/>
      Bairro: {address.bairro}<br/>
      Cidade: {address.localidade}<br/>
      Estado: {address.uf}<br/>
    </div>
  )
}

export default AddressInfo