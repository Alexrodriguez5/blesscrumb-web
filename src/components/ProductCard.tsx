import { asset } from '../lib/asset';
import { useRef, useState } from 'react';
import { isOrderable, type Product } from '../catalog';
import { business } from '../config/business';
import { formatCOP } from '../lib/money';
import { flyToCart } from '../lib/motion';
import { useCart } from '../state/CartContext';
import { CheckIcon, PlusIcon } from './Icons';
import { QuantityStepper } from './QuantityStepper';
import './ProductCard.css';

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { add, quantityOf, announce, open } = useCart();
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const orderable = isOrderable(product);
  const inCart = quantityOf(product.id);
  const soldOut = product.availability === 'sold_out';
  const noPrice = product.priceCOP === null;
  const current = product.images[img] ?? product.images[0];
  const titleId = `p-${product.id}`;

  const onAdd = () => {
    if (!orderable) return;
    add(product.id, qty);
    flyToCart(imgRef.current);
    announce(`Agregaste ${qty} ${product.name} a tu pedido.`);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
    setQty(1);
  };

  return (
    <article className={`product-card accent-${product.accent} reveal`} style={{ '--d': `${index * 120}ms` } as React.CSSProperties} aria-labelledby={titleId}>
      <div className="pc-stage">
        <span className="pc-disc" aria-hidden="true" />
        {current && (
          <img
            ref={imgRef}
            key={current.base}
            className="pc-img"
            src={`${current.base}-720.webp`}
            srcSet={`${current.base}-400.webp 400w, ${current.base}-720.webp 720w`}
            sizes="(max-width: 700px) 78vw, (max-width: 1100px) 40vw, 360px"
            width={720}
            height={720}
            alt={current.alt}
            loading="lazy"
            decoding="async"
          />
        )}
        {!current && (
          <>
            <img ref={imgRef} className="pc-placeholder" src={asset('brand/icono-galleta.svg')} width={160} height={160} alt="" aria-hidden="true" loading="lazy" />
            <span className="pc-photo-note">Foto muy pronto</span>
          </>
        )}
        <span className={`pc-badge ${soldOut ? 'is-out' : ''}`}>{soldOut ? 'Agotada por hoy' : noPrice ? 'Muy pronto' : 'Disponible'}</span>
        {product.images.length > 1 && (
          <div className="pc-dots" role="group" aria-label={`Fotos de ${product.name}`}>
            {product.images.map((im, i) => (
              <button
                key={im.base}
                type="button"
                className={i === img ? 'is-active' : ''}
                aria-label={`Ver foto ${i + 1} de ${product.images.length}`}
                aria-pressed={i === img}
                onClick={() => setImg(i)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="pc-body">
        <ul className="pc-tags" aria-label="Características">
          <li className="tag-fill">{product.filling ? `Relleno de ${product.filling.toLowerCase()}` : 'Sin relleno'}</li>
          <li>{product.highlight}</li>
        </ul>
        <h3 id={titleId} className="pc-name">
          {product.name}
        </h3>
        <p className="pc-tagline">{product.tagline}</p>
        <p className="pc-desc">{product.description}</p>

        <div className="pc-price-row">
          {noPrice ? (
            <p className="pc-price is-pending">Precio por confirmar</p>
          ) : (
            <p className="pc-price">
              {formatCOP(product.priceCOP!)} <span>c/u</span>
            </p>
          )}
          {inCart > 0 && (
            <button type="button" className="pc-incart" onClick={open}>
              <CheckIcon size={16} /> {inCart} en tu pedido
            </button>
          )}
        </div>

        <div className="pc-actions">
          <QuantityStepper value={qty} max={business.maxUnitsPerProduct} onChange={setQty} label={`Cantidad de ${product.name}`} disabled={!orderable} />
          <button type="button" className={`btn pc-add ${justAdded ? 'is-added' : ''}`} onClick={onAdd} disabled={!orderable} aria-describedby={!orderable ? `${titleId}-why` : undefined}>
            {justAdded ? (
              <>
                <CheckIcon /> ¡Agregada!
              </>
            ) : (
              <>
                <PlusIcon /> Agregar
              </>
            )}
          </button>
        </div>
        {!orderable && (
          <p className="pc-why" id={`${titleId}-why`}>
            {soldOut ? 'Hoy se acabaron. Vuelve mañana o escríbenos.' : 'Estamos definiendo el precio. Muy pronto podrás pedirla aquí.'}
          </p>
        )}
      </div>
    </article>
  );
}
