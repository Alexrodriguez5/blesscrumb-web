import { visibleProducts } from '../catalog';
import { useCart } from '../state/CartContext';
import { Blessy } from './Logo';
import { ProductCard } from './ProductCard';
import './Catalog.css';

export function Catalog() {
  const { catalog } = useCart();
  const products = visibleProducts(catalog);
  return (
    <section className="section catalog" id="galletas" aria-labelledby="catalog-title">
      <div className="container">
        <div className="section-head catalog-head reveal">
          <span className="eyebrow">Nuestras galletas</span>
          <h2 id="catalog-title">Encuentra tu bendición</h2>
          <p>Cuatro formas de disfrutar una buena mordida: tres con arequipe en el centro y la clásica de avena.</p>
        </div>
        {products.length === 0 ? (
          <div className="catalog-empty">
            <Blessy size={96} />
            <p>Estamos horneando. Muy pronto verás aquí nuestras galletas.</p>
          </div>
        ) : (
          <div className="catalog-grid">
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
