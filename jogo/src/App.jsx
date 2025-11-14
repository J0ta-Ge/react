import { use, useState } from 'react'
import './App.css'
import Mensagem from './Mensagem'

function App() {
  const [numSecreto, setNumSecreto] = useState(() => Math.floor(Math.random() * 100) + 1);
  const [palpite, setPalpite] = useState('');
  const [chutes, setChutes] = useState([]);
  const [mensagem, setMensagem] = useState("Adivinhe um número entre 1 e 100!");

  const VerificarPalpite = () => {
    const numero = parseInt(palpite, 10);
    if (Number.isNaN(numero) || numero < 1 || numero > 100) {
      setMensagem("Digite um valor válido!");
      return;
    }

    setChutes((prev) => [...prev, numero]);
    if (numero === numSecreto) {
      setMensagem("Você acertou! Parabéns!");
    } else if (numero < numSecreto) {
      setMensagem("O número secreto é maior");
    } else {
      setMensagem("O número secreto é menor");
    }
    setPalpite('');
  }

  const reset = () => {
    setPalpite('');
    setChutes([]);
    setMensagem("Novo Jogo! Adivinhe entre 1 e 100!");
    setNumSecreto(Math.floor(Math.random() * 100) + 1);
  }     

  return (
    <>
      <div>
        <h1>Jogo de adivinhação</h1>
        <Mensagem texto={mensagem}/>
        <input type='number' value={palpite} onChange={(e) => setPalpite(e.target.value)} min='1' max='100' placeholder='digite seu chute...' />
        <button onClick={VerificarPalpite}>Chutar</button>
      </div>
      {chutes.length > 0 && (
        <div>
          <h3>Você já arriscou:</h3>
          {chutes.map((item, index) => (
            <span key={index}>{item} - </span>
          ))}
        </div>
    )}

      <button onClick={reset}>Novo Jogo!</button>
    </>
  )
}

export default App
