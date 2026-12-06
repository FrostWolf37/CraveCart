// @vitest-environment jsdom
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import ProductForm from './ProductForm.jsx';
import { createProduct } from '../api.js';

vi.mock('../api.js', () => ({
  createProduct: vi.fn(),
  getProduct: vi.fn(),
  updateProduct: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(cleanup);

function renderForm() {
  return render(
    <MemoryRouter initialEntries={['/products/new']}>
      <Routes>
        <Route path="/products/new" element={<ProductForm />} />
        <Route path="/products/:id" element={<p>Detail page</p>} />
      </Routes>
    </MemoryRouter>
  );
}

function fillForm() {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Oranges' } });
  fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Dairy' } });
  fireEvent.change(screen.getByLabelText('Quantity'), { target: { value: '12' } });
  fireEvent.change(screen.getByLabelText('Price'), { target: { value: '2.5' } });
}

describe('ProductForm adding a product', () => {
  it('sends the entered values to createProduct and goes to the new product page', async () => {
    createProduct.mockResolvedValue({ id: 7 });
    renderForm();

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Detail page')).toBeTruthy();
    expect(createProduct).toHaveBeenCalledTimes(1);
    expect(createProduct).toHaveBeenCalledWith({
      name: 'Oranges',
      category: 'Dairy',
      quantity: 12,
      price: 2.5,
    });
  });

  it('shows the error and keeps the form when createProduct fails', async () => {
    createProduct.mockRejectedValue(new Error('Name is required'));
    renderForm();

    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));

    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain('Name is required');
    expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy();
    expect(screen.queryByText('Detail page')).toBeNull();
  });
});