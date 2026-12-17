import { CartDrawer } from './components/CartDrawer';
import { Catalog } from './components/Catalog';
import { ComingSoon } from './components/ComingSoon';
import { Contact } from './components/Contact';
import { Essence } from './components/Essence';
import { FillingSection } from './components/FillingSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowToOrder } from './components/HowToOrder';
import { MobileCartBar } from './components/MobileCartBar';
import { StructuredData } from './components/StructuredData';
import { pendingBusinessFields } from './config/business';
import { env } from './config/env';
import { usesDemoPrices } from './catalog';
import { useReveal } from './lib/useReveal';
import { CartProvider, useCart } from './state/CartContext';

function LiveRegion() {
  const { announcement } = useCart();
  return (
    <div className="sr-only" aria-live="polite" role="status">
      {announcement}
    </div>
  );
}

function Page() {
  useReveal();
  const pending = env.isDev ? pendingBusinessFields() : [];
  return (
    <>
      <a href="#galletas" className="skip-link">
        Ir a las galletas
      </a>
      {env.demoMode && (
        <p className="demo-banner" role="note">
          {usesDemoPrices ? 'Versión de prueba · Los precios son de ejemplo, no son precios reales.' : 'Versión de prueba · El pedido se abre en el chat de WhatsApp que elijas.'}
        </p>
      )}
      <Header />
      <main id="contenido">
        <Hero />
        <HowToOrder />
        <Catalog />
        <FillingSection />
        <Essence />
        <ComingSoon />
        <Contact />
        {pending.length > 0 && (
          <div className="container" style={{ marginBottom: '2rem' }}>
            <div className="dev-pending">
              <strong>Datos pendientes (solo visible en desarrollo):</strong> {pending.join(' · ')}
            </div>
          </div>
        )}
      </main>
      <Footer />
      <MobileCartBar />
      <CartDrawer />
      <LiveRegion />
      <StructuredData />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Page />
    </CartProvider>
  );
}
