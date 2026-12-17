import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../src/pages/index';
import '@testing-library/jest-dom';

test('renders esports match schedule dashboard', () => {
  render(<App />);
  const linkElement = screen.getByText(/Esports Match Schedule Dashboard/i);
  expect(linkElement).toBeInTheDocument();
});