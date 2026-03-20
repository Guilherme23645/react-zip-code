import { useState } from "react"
import Entry from "./Entry"

const App = () => {
  const [entry, setEntry] = useState("")
  const [address, setAddress] = useState({});

  return (
    <div>
      <Entry entry={entry}/>
      <AddressInfo address={address}/>
    </div>
  )
}

export default App