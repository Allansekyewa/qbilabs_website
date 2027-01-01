import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { ServicesPage } from '@/pages/ServicesPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';

function App() {
  return (
    <div className="min-h-screen bg-white font-body text-ink">
      <Navbar />
      <main>
        <section id="home" className="scroll-mt-[4.5rem]">
          <HomePage />
        </section>
        <section id="services" className="scroll-mt-[4.5rem]">
          <ServicesPage />
        </section>
        <section id="products" className="scroll-mt-[4.5rem]">
          <ProductsPage />
        </section>
        <section id="about" className="scroll-mt-[4.5rem]">
          <AboutPage />
        </section>
        <section id="contact" className="scroll-mt-[4.5rem]">
          <ContactPage />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
