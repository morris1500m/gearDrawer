import { render, screen } from '@testing-library/react';
import App from './App';

test('the download is a .dxf file', () => {
  render(<App />);
  expect(screen.getByText('Download DXF')).toHaveAttribute('download', 'epicycloidal_wheel_gearModule0_2teethNum18.dxf');
});
