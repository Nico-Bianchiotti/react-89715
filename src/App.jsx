import "./App.css";
import ItemDetailContainer from "./components/ItemDetailContainer/ItemDetailContainer";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";
import NavBar from "./components/NavBar/NavBar";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app">
          
          <NavBar title="Tu Deporte" />

          <main className="app-content">
            <Routes>

              <Route
                path="/"
                element={<ItemListContainer greetings="Productos destacados" />}
              />

              <Route
                path="/category/:categoryId"
                element={<ItemListContainer greetings="Categoria seleccionada" />}
              />

              <Route
                path="/detail/:productId"
                element={<ItemDetailContainer />}
              />

              <Route
                path="/cart"
                element={<Cart />}
              />

              <Route
                path="/checkout"
                element={<Checkout />}
              />

              <Route
                path="*"
                element={
                  <div className="not-found">
                    <h1>404</h1>
                    <p>Pagina no encontrada.</p>
                  </div>
                }
              />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;