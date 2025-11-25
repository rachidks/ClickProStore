import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Categories from './pages/Categories'
import Offers from './pages/Offers'
import Contact from './pages/Contact'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import ProductsAdmin from './pages/admin/ProductsAdmin'
import OrdersAdmin from './pages/admin/OrdersAdmin'
import Stats from './pages/admin/Stats'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import Toast from './components/Toast'
import ImageManager from './pages/admin/ImageManager'
import BannersAdmin from './pages/admin/BannersAdmin'

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/admin" />
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Login />} />
        <Route path="/admin/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/admin/products" element={<PrivateRoute><ProductsAdmin /></PrivateRoute>} />
        <Route path="/admin/orders" element={<PrivateRoute><OrdersAdmin /></PrivateRoute>} />
        <Route path="/admin/stats" element={<PrivateRoute><Stats /></PrivateRoute>} />
        <Route path="/admin/products/:id/images" element={<PrivateRoute><ImageManager /></PrivateRoute>} />
        <Route path="/admin/banners" element={<PrivateRoute><BannersAdmin /></PrivateRoute>} />
      </Routes>
      <FloatingWhatsApp />
      <Toast />
      <Footer />
    </div>
  )
}