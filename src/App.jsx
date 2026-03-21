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
    const response = await fetch(`https://viacep.com.br/ws/${entry}/json`)
    const data = await response.json()
    setAddress({...data})
  }

  return (
    <div>
      <Entry entry={entry} handleClick={handleClick} onEntryChange={onEntryChange}/>
      <AddressInfo address={address}/>
    </div>
  )
}

export default App