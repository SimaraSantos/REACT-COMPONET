import './App.css'
import MyFirstComponent from './components/MyFirstComponent'

const meuSegredo = import.meta.env.VITE_SEGREDO;

function App() {


  return (
    <h1>
      Olá Mundo!
      <p>Eu sou uma nova programadora</p>
      {meuSegredo}
      <MyFirstComponent name="Simara Santos" />
    </h1>
  )
}

export default App
