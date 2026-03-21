import { useState } from "react"
import Entry from "./Entry"
import AddressInfo from "./AddressInfo";

const App = () => {
  const [entry, setEntry] = useState("")
  const [address, setAddress] = useState({});

  const onEntryChange = (value) => {
    setEntry(value)
  }

  const handleClick = async () => {
    try {
      const response = await fetch(`https://viacep.com.br/ws/${entry}/json`)

      if (!response.ok) throw new Error(`HTTP error: ${response.status}`)

      const data = await response.json()

      setAddress({...data})
    }
    catch (error) {
      console.error("Something went wrong: ", error.message)
    }
  }

  return (
    <div>
      <Entry entry={entry} handleClick={handleClick} onEntryChange={onEntryChange}/>
      <AddressInfo address={address}/>
    </div>
  )
}

export default App