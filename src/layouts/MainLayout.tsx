import { Outlet } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
