const Entry = ({entry, handleClick, onEntryChange}) => {
  const handleSubmit = (e) => {
    e.preventDefault()
    handleClick()
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={entry} onChange={(e) => onEntryChange(e.target.value)} />
      <button type="submit">Enviar</button>
    </form>
  )
}

export default Entry