import { useState } from 'react'
import './App.css'
import imgCombo1 from './assets/combo.avif'
import imgCombo2 from './assets/casal.webp'

function App() {
  const [tipoCombo, setTipoCombo] = useState('casal')

  const alterarCombo = (tipo) => {
    setTipoCombo(tipoCombo === 'casal' ? 'familia' : 'casal')
  }

  const dadosCombo = {
    casal: {
      imagem: imgCombo2,
      titulo: 'Combo para duas pessoas',
      preco: 'R$ 65,00',
      descrição: 'Dois hambúrgueres, duas porções de batata e dois refrigerantes.'
    },
    familia: {
      imagem: imgCombo1,
      titulo: 'Combo para 4 pessoas',
      preco: 'R$ 120,00',
      descrição: 'Quatro hambúrgueres, quatro porções de batata e quatro refrigerantes.'
    }
  }

  return (
    <>
      <div className="container">
        <h1>Escolha o seu combo</h1>
        <button>Mudar Combo</button>
      </div>
    </>
  )
}

export default App
