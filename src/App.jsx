import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import ItemListContainer from './containers/ItemListContainer'
import ItemDetailContainer from './containers/ItemDetailContainer'
import NotFound from './pages/NotFound'

export default function App(){
  return (
    <div>
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<ItemListContainer greeting="Catálogo" />} />
          <Route path="/category/:categoryId" element={<ItemListContainer greeting="Categoría" />} />
          <Route path="/item/:id" element={<ItemDetailContainer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer container">Entrega 2 – Navegación con React Router</footer>
    </div>
  )
}
