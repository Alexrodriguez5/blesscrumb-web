import { describe, expect, it } from 'vitest';
import { cartReducer, emptyCart, summarize } from '../src/lib/cart';
import { deliveryFee, emptyCustomer, validateCustomer, type CustomerData } from '../src/lib/order';
import { buildOrderMessage, buildOrderPayload, buildWhatsAppUrl } from '../src/lib/whatsapp';
import { cfg, priced } from './fixtures';

const rules = { catalog: priced, maxUnitsPerProduct: 99 };
const cart = [
  { type: 'add' as const, productId: 'oreo-arequipe', quantity: 2 },
  { type: 'add' as const, productId: 'dark-chocolate-arequipe', quantity: 1 },
].reduce((s, a) => cartReducer(s, a, rules), emptyCart);
const summary = summarize(cart, priced);

const customer: CustomerData = {
  ...emptyCustomer,
  name: 'Ana María  Pérez',
  delivery: 'domicilio',
  address: 'Cra 7 # 45-12 apto 301',
  neighborhood: 'Chapinero',
  notes: 'Es un regalo & sorpresa',
  acceptsPrivacy: true,
};

describe('mensaje de WhatsApp', () => {
  it('lista productos, cantidades y precios con domicilio por confirmar', () => {
    const msg = buildOrderMessage(buildOrderPayload(summary, customer, cfg()), cfg());
    expect(msg).toContain('Hola, BlessCrumb. ¡Quiero realizar un pedido!');
    expect(msg).toContain('1. Oreo & Arequipe\nCantidad: 2\nPrecio unitario: $ 9.500');
    expect(msg).toContain('2. Dark Chocolate & Arequipe\nCantidad: 1\nPrecio unitario: $ 10.500');
    expect(msg).toContain('Subtotal: $ 29.500');
    expect(msg).toContain('Domicilio: Por confirmar');
    expect(msg).toContain('Total: $ 29.500 + domicilio por confirmar');
    expect(msg).toContain('Nombre: Ana María Pérez');
    expect(msg).toContain('Dirección: Cra 7 # 45-12 apto 301');
    expect(msg).toContain('Barrio: Chapinero');
    expect(msg).toContain('Observaciones: Es un regalo & sorpresa');
    expect(msg).not.toContain('White Chocolate');
    expect(msg.trim().endsWith('¡Gracias!')).toBe(true);
  });

  it('suma la tarifa de domicilio cuando la zona la tiene', () => {
    const c = cfg({ delivery: { ...cfg().delivery, homeDelivery: { enabled: true, zones: [{ name: 'Chapinero', feeCOP: 6000 }], defaultFeeCOP: null } } });
    expect(deliveryFee(customer, c)).toBe(6000);
    const msg = buildOrderMessage(buildOrderPayload(summary, customer, c), c);
    expect(msg).toContain('Domicilio: $ 6.000');
    expect(msg).toContain('Total: $ 35.500');
  });

  it('recoger no cobra domicilio ni pide dirección', () => {
    const pick = { ...customer, delivery: 'recoger' as const, address: '', neighborhood: '' };
    expect(validateCustomer(pick, cfg())).toEqual({});
    const msg = buildOrderMessage(buildOrderPayload(summary, pick, cfg()), cfg());
    expect(msg).toContain('Entrega: Recoger en punto acordado');
    expect(msg).toContain('Total: $ 29.500');
    expect(msg).not.toContain('Dirección');
  });

  it('codifica el mensaje correctamente en el enlace wa.me', () => {
    const msg = buildOrderMessage(buildOrderPayload(summary, customer, cfg()), cfg());
    const url = buildWhatsAppUrl('+57 300 123 4567', msg)!;
    expect(url.startsWith('https://wa.me/573001234567?text=')).toBe(true);
    const text = new URL(url).searchParams.get('text');
    expect(text).toBe(msg);
    expect(url).not.toMatch(/[\s&#](?!.*text=)/);
    expect(url).toContain('%26'); // el "&" de las observaciones no rompe el enlace
  });

  it('sin número no genera enlace (salvo modo demostración)', () => {
    expect(buildWhatsAppUrl(null, 'hola')).toBeNull();
    expect(buildWhatsAppUrl('123', 'hola')).toBeNull();
    expect(buildWhatsAppUrl(null, 'hola', true)).toBe('https://wa.me/?text=hola');
  });

  it('marca los pedidos de prueba', () => {
    const msg = buildOrderMessage(buildOrderPayload(summary, customer, cfg(), true), cfg());
    expect(msg).toContain('PEDIDO DE PRUEBA');
  });
});

describe('validación del formulario', () => {
  it('exige nombre, entrega y autorización de datos', () => {
    const e = validateCustomer(emptyCustomer, cfg());
    expect(Object.keys(e).sort()).toEqual(['acceptsPrivacy', 'delivery', 'name']);
  });
  it('a domicilio exige dirección y barrio', () => {
    const e = validateCustomer({ ...customer, address: '', neighborhood: '' }, cfg());
    expect(e.address).toBeTruthy();
    expect(e.neighborhood).toBeTruthy();
  });
  it('valida el teléfono solo si lo escriben', () => {
    expect(validateCustomer({ ...customer, phone: '12' }, cfg()).phone).toBeTruthy();
    expect(validateCustomer({ ...customer, phone: '300 123 4567' }, cfg()).phone).toBeUndefined();
    expect(validateCustomer({ ...customer, phone: '' }, cfg({ customerPhoneField: 'required' })).phone).toBeTruthy();
  });
  it('pide método de pago solo cuando hay métodos configurados', () => {
    expect(validateCustomer(customer, cfg()).paymentMethod).toBeUndefined();
    expect(validateCustomer(customer, cfg({ paymentMethods: ['Nequi', 'Efectivo'] })).paymentMethod).toBeTruthy();
    expect(validateCustomer({ ...customer, paymentMethod: 'Nequi' }, cfg({ paymentMethods: ['Nequi'] })).paymentMethod).toBeUndefined();
  });
});
