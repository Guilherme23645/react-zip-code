import { useState } from "react"
import Entry from "./Entry"
import AddressInfo from "./AddressInfo";

const App = () => {
  const [entry, setEntry] = useState("")
  const [address, setAddress] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const onEntryChange = (value) => {
    setEntry(value)
  }

  const handleClick = async () => {
    if (entry.length !== 8) {
      setError("CEP deve ter 8 dígitos")
      setAddress(null)
      return
    }

    setLoading(true)
    setError(null)
    setAddress(null)

    try {
      const response = await fetch(`https://viacep.com.br/ws/${entry}/json`)

      if (!response.ok) throw new Error(`HTTP error: ${response.status}`)

      const data = await response.json()

      if (data.erro) {
        throw new Error("CEP not found")
      }

      setAddress(data)
    }
    catch (err) {
      setError(err.message)
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Entry entry={entry} handleClick={handleClick} onEntryChange={onEntryChange}/>
      {loading && <p>Carregando...</p>}
      {error && <p>Erro: {error}</p>}
      {address && <AddressInfo address={address} />}
    </div>
  )
}

export default App