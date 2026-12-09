import { Route, Routes } from "react-router"
import MainLayout from "./layouts/MainLayout"
import HomePage from "./pages/HomePage"
import CoinDetailsPage from "./pages/CoinDetailsPage"

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/coin/:id" element={<CoinDetailsPage />} />
      </Route>
    </Routes>
  )
}

export default App
