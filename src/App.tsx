import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './components/Home';
import { Product } from './components/Product';
import { Card } from './components/Card';
import { Nari } from './components/Nari';
import { Features } from './components/Features';
import { TechSpecs } from './components/TechSpecs';
import CartImproved from './components/CartImproved';
import { About } from './components/About';
import { Community } from './components/Community';
import Gallery from './components/Gallery';
import Leaderboard from './components/Leaderboard';
import Events from './components/Events';
import Ambassadors from './components/Ambassadors';
import EmailVerify from './components/EmailVerify';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import CheckoutNew from './components/CheckoutNew';
import OrderSuccess from './components/OrderSuccess';
import OrderTracking from './components/OrderTracking';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartProvider } from './CartContext';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-[#000000] text-white">
          <Toaster position="top-right" theme="dark" />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
            <Route path="/card" element={<Card />} />
            <Route path="/nari" element={<Nari />} />
            <Route path="/features" element={<Features />} />
            <Route path="/tech-specs" element={<TechSpecs />} />
            <Route path="/about" element={<About />} />
            <Route path="/community" element={<Community />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/events" element={<Events />} />
            <Route path="/ambassadors" element={<Ambassadors />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/email-verify" element={<EmailVerify />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/cart" element={<CartImproved />} />
            <Route path="/checkout" element={<CheckoutNew />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/order-tracking/:orderId" element={<OrderTracking />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}
