import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartProvider } from '../src/state/CartContext';
import { Catalog } from '../src/components/Catalog';
import { CartDrawer } from '../src/components/CartDrawer';
import { Header } from '../src/components/Header';
import { products } from '../src/catalog/products';
import { priced } from './fixtures';

function Shop({ catalog = priced }) {
  return (
    <CartProvider catalog={catalog}>
      <Header />
      <Catalog />
      <CartDrawer />
    </CartProvider>
  );
}

describe('flujo completo de compra', () => {
  it('agrega galletas, revisa el pedido y abre WhatsApp con el mensaje', async () => {
    const user = userEvent.setup();
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<Shop />);

    const oreo = screen.getByRole('article', { name: 'Oreo & Arequipe' });
    await user.click(within(oreo).getByRole('button', { name: 'Agregar una' }));
    await user.click(within(oreo).getByRole('button', { name: /Agregar$/ }));
    const white = screen.getByRole('article', { name: 'White Chocolate & Arequipe' });
    await user.click(within(white).getByRole('button', { name: /Agregar$/ }));

    expect(screen.getByRole('button', { name: /Tu pedido 3 galletas/ })).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('blesscrumb.cart.v1')!).lines).toEqual([
      { productId: 'oreo-arequipe', quantity: 2 },
      { productId: 'white-chocolate-arequipe', quantity: 1 },
    ]);

    await user.click(screen.getByRole('button', { name: /Tu pedido \d/ }));
    const dialog = screen.getByRole('dialog', { hidden: true });
    expect(within(dialog).getByText('$ 29.000')).toBeTruthy();

    // sube White a 2
    await user.click(within(dialog).getAllByRole('button', { name: 'Agregar una', hidden: true })[1]!);
    expect(within(dialog).getByText('$ 39.000')).toBeTruthy();

    await user.click(within(dialog).getByRole('button', { name: /Continuar/, hidden: true }));
    // Enviar sin datos muestra errores y no abre WhatsApp
    await user.click(within(dialog).getByRole('button', { name: /Enviar pedido por WhatsApp/, hidden: true }));
    expect(open).not.toHaveBeenCalled();
    expect(within(dialog).getByText(/Escribe tu nombre/)).toBeTruthy();

    await user.type(within(dialog).getByLabelText('Tu nombre'), 'Laura');
    await user.click(within(dialog).getByLabelText(/Domicilio/));
    await user.type(within(dialog).getByLabelText('Dirección'), 'Calle 10 # 5-20');
    await user.type(within(dialog).getByLabelText('Barrio'), 'Centro');
    await user.click(within(dialog).getByRole('checkbox'));
    await user.click(within(dialog).getByRole('button', { name: /Enviar pedido por WhatsApp/, hidden: true }));

    expect(open).toHaveBeenCalledTimes(1);
    const url = open.mock.calls[0]![0] as string;
    expect(url.startsWith('https://wa.me/573001234567?text=')).toBe(true);
    const text = new URL(url).searchParams.get('text')!;
    expect(text).toContain('Oreo & Arequipe\nCantidad: 2');
    expect(text).toContain('White Chocolate & Arequipe\nCantidad: 2');
    expect(text).toContain('Subtotal: $ 39.000');
    expect(text).toContain('Domicilio: Por confirmar');
    expect(text).toContain('Nombre: Laura');
    // No afirmamos que el pedido llegó: el cliente debe pulsar enviar
    expect(within(dialog).getByText(/pulsa enviar/)).toBeTruthy();
    open.mockRestore();
  });

  it('sin precios configurados no deja agregar', async () => {
    const user = userEvent.setup();
    render(<Shop catalog={products.map((p) => ({ ...p, priceCOP: null }))} />);
    const btns = screen.getAllByRole('button', { name: /Agregar$/ });
    btns.forEach((b) => expect((b as HTMLButtonElement).disabled).toBe(true));
    expect(screen.getAllByText('Precio por confirmar')).toHaveLength(products.length);
    await user.click(btns[0]!);
    expect(screen.getByRole('button', { name: /Tu pedido 0 galletas/ })).toBeTruthy();
  });

  it('recupera el carrito guardado e ignora productos que ya no existen', async () => {
    localStorage.setItem('blesscrumb.cart.v1', JSON.stringify({ lines: [{ productId: 'dark-chocolate-arequipe', quantity: 4 }, { productId: 'vieja', quantity: 2 }] }));
    render(<Shop />);
    expect(await screen.findByRole('button', { name: /Tu pedido 4 galletas/ })).toBeTruthy();
  });
});
