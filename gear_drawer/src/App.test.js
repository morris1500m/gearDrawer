import { render, screen } from '@testing-library/react';
import App from './App';

test('draws a gear and offers it for download on load', () => {
  const { container } = render(<App />);
  expect(container.querySelector('#svgGroup')).toBeInTheDocument();
  expect(screen.getByText('Download DXF')).toHaveAttribute('href');
});
