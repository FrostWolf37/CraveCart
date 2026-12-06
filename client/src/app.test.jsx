// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, it, expect, vi } from 'vitest';
import App from './App';

vi.mock('./pages/ProductList.jsx', () => ({
  default: () => <div>Product List</div>,
}));

describe('App', () => {
  it('renders the main layout and default product list route', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByAltText(/cravecart logo/i)).toBeTruthy();
    expect(screen.getByText('Product List')).toBeTruthy();
  });
});