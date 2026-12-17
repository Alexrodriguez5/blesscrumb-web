import { asset } from '../lib/asset';
import type { ReactNode } from 'react';
import { business } from '../config/business';
import { Footer } from '../components/Footer';
import { Logo } from '../components/Logo';
import { BackIcon } from '../components/Icons';
import './legal.css';

export type LegalKey = 'terminos' | 'privacidad' | 'envios';

/** Muestra el dato real o un marcador visible de dato pendiente. */
function V({ v, label }: { v: string | null | undefined; label: string }) {
  return v ? <>{v}</> : <mark className="pending">[Pendiente: {label}]</mark>;
}

function Provider() {
  const l = business.legal;
  return (
    <ul className="provider">
      <li>Nombre o razón social: <V v={l.legalName} label="razón social" /></li>
      <li>NIT o cédula: <V v={l.taxId} label="NIT" /></li>
      <li>Dirección: <V v={l.address} label="dirección" /></li>
      <li>Correo: <V v={l.email ?? business.contact.email} label="correo" /></li>
      <li>Teléfono / WhatsApp: <V v={business.contact.phoneDisplay} label="teléfono" /></li>
    </ul>
  );
}

const PAGES: Record<LegalKey, { title: string; body: ReactNode }> = {
  terminos: {
    title: 'Términos y condiciones',
    body: (
      <>
        <h2>1. Quién vende</h2>
        <p>Esta tienda en línea es operada por:</p>
        <Provider />
        <h2>2. Cómo funciona un pedido</h2>
        <p>
          En esta página eliges productos y cantidades, y escribes tus datos de entrega. Al pulsar «Enviar pedido por WhatsApp», se abre
          WhatsApp con un mensaje que resume tu pedido. El pedido solo se envía cuando tú pulsas enviar dentro de WhatsApp.
        </p>
        <p>
          El pedido queda confirmado cuando {business.brandName} te responde por WhatsApp confirmando disponibilidad, valor total (incluido el
          domicilio, si aplica), forma de pago y momento de entrega. Antes de esa confirmación no existe obligación de entrega ni de pago.
        </p>
        <h2>3. Precios</h2>
        <p>
          Los precios están en pesos colombianos (COP) y son los que ves en la página al momento de armar el pedido.{' '}
          <mark className="pending">[Pendiente: indicar si los precios incluyen los impuestos aplicables]</mark>. El valor del domicilio se informa
          antes de confirmar el pedido.
        </p>
        <h2>4. Productos</h2>
        <p>
          Nuestras galletas son artesanales: el tamaño, la forma y la cantidad de trozos pueden variar un poco de una galleta a otra y de las
          fotos. Las tres variedades llevan relleno de arequipe.
        </p>
        <p>
          <strong>Alérgenos e ingredientes:</strong> <mark className="pending">[Pendiente: lista de ingredientes y alérgenos de cada galleta]</mark>.
          Si tienes una alergia, escríbenos antes de pedir.
        </p>
        <h2>5. Pagos</h2>
        <p>
          {business.paymentMethods.length > 0 ? (
            <>Aceptamos: {business.paymentMethods.join(', ')}.</>
          ) : (
            <mark className="pending">[Pendiente: métodos de pago aceptados]</mark>
          )}{' '}
          Esta página no recibe ni guarda datos de tarjetas ni de cuentas bancarias.
        </p>
        <h2>6. Peticiones, quejas y reclamos</h2>
        <p>
          Puedes escribirnos por WhatsApp o al correo indicado arriba. También puedes acudir a la Superintendencia de Industria y Comercio (
          <a href="https://www.sic.gov.co" target="_blank" rel="noopener noreferrer">www.sic.gov.co</a>).
        </p>
        <h2>7. Ley aplicable</h2>
        <p>Estos términos se rigen por las leyes de Colombia, en especial la Ley 1480 de 2011 (Estatuto del Consumidor).</p>
      </>
    ),
  },
  privacidad: {
    title: 'Política de tratamiento de datos personales',
    body: (
      <>
        <p>Esta política cumple la Ley 1581 de 2012 y sus decretos reglamentarios.</p>
        <h2>1. Responsable</h2>
        <Provider />
        <h2>2. Qué datos usamos</h2>
        <p>
          Nombre, teléfono (si lo escribes), modalidad de entrega, dirección, barrio, observaciones y, si aplica, método de pago. También el número
          de WhatsApp desde el que nos escribes.
        </p>
        <h2>3. Para qué</h2>
        <p>Solo para preparar, confirmar, entregar y dar seguimiento a tu pedido, y para atender tus peticiones, quejas o reclamos.</p>
        <h2>4. Dónde quedan</h2>
        <p>
          Esta página no envía tus datos a ningún servidor propio: los usa para escribir el mensaje que tú decides enviar por WhatsApp. El carrito
          (productos y cantidades) se guarda solo en tu navegador para que no lo pierdas al recargar. La conversación en WhatsApp también se rige
          por las condiciones de WhatsApp.
        </p>
        <h2>5. Tus derechos</h2>
        <p>
          Puedes conocer, actualizar, rectificar y pedir que eliminemos tus datos, y revocar la autorización, escribiéndonos por WhatsApp o al correo
          indicado arriba. Respondemos consultas en máximo diez (10) días hábiles y reclamos en máximo quince (15) días hábiles, según la ley. Si no
          quedas satisfecho, puedes acudir a la Superintendencia de Industria y Comercio.
        </p>
        <h2>6. Vigencia</h2>
        <p>
          Última actualización: <V v={business.legal.policiesUpdatedAt} label="fecha" />.
        </p>
      </>
    ),
  },
  envios: {
    title: 'Envíos, cambios y retracto',
    body: (
      <>
        <h2>1. Entregas</h2>
        <ul>
          {business.delivery.homeDelivery.enabled && (
            <li>
              <strong>Domicilio:</strong>{' '}
              {business.city ? <>en {business.city}. </> : <mark className="pending">[Pendiente: ciudad y zonas de cobertura]</mark>} La tarifa se
              muestra al hacer el pedido o se confirma por WhatsApp antes de cerrar el pedido.
            </li>
          )}
          {business.delivery.pickup.enabled && (
            <li>
              <strong>Recoger:</strong> {business.delivery.pickup.pointDescription ?? 'en un punto que acordamos contigo por WhatsApp.'}
            </li>
          )}
        </ul>
        <p>El día y la hora de entrega se acuerdan por WhatsApp al confirmar el pedido.</p>
        <h2>2. Derecho de retracto</h2>
        <p>
          Nuestras galletas son alimentos perecederos. Por eso, según el artículo 47 de la Ley 1480 de 2011, el derecho de retracto no aplica a
          estos productos.
        </p>
        <h2>3. Si algo llega mal</h2>
        <p>
          Si tu pedido llega incompleto, equivocado o en mal estado, escríbenos por WhatsApp con una foto{' '}
          <mark className="pending">[Pendiente: plazo para reportar, por ejemplo el mismo día de la entrega]</mark>. Revisamos el caso y te
          ofrecemos reposición o devolución del dinero, según corresponda.
        </p>
        <h2>4. Reversión del pago</h2>
        <p>
          Si pagaste por un medio electrónico, puedes pedir la reversión del pago en los casos previstos en el artículo 51 de la Ley 1480 de 2011.
        </p>
      </>
    ),
  },
};

export function LegalPage({ page }: { page: LegalKey }) {
  const p = PAGES[page] ?? PAGES.terminos;
  return (
    <>
      <header className="legal-header">
        <div className="container legal-header-inner">
          <a href={asset('')} aria-label="BlessCrumb, volver a la tienda">
            <Logo width={150} alt="" />
          </a>
          <a href={`${asset('')}#galletas`} className="btn btn-ghost legal-back">
            <BackIcon /> Volver a la tienda
          </a>
        </div>
      </header>
      <main className="container legal" id="contenido">
        <h1>{p.title}</h1>
        <article className="legal-body">{p.body}</article>
      </main>
      <Footer base={asset('')} />
    </>
  );
}
