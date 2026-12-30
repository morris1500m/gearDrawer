import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

const dxf = () => atob(screen.getByText('Download DXF').getAttribute('href').split(',')[1]);

const openCycloidalForm = () => {
  render(<App />);
  fireEvent.mouseDown(screen.getAllByRole('button', { expanded: false })[0]);
  fireEvent.click(within(screen.getByRole('listbox')).getByText(/^Cycloidal/));
  return screen.getByLabelText('wheel-teeth-number');
};

test('typing 8 teeth gives the same gear as the initial 8', () => {
  const teeth = openCycloidalForm();
  const initial = dxf();
  fireEvent.change(teeth, { target: { value: '30' } });
  expect(dxf()).not.toBe(initial);
  fireEvent.change(teeth, { target: { value: '8' } });
  expect(dxf()).toBe(initial);
});

test.each(['10.5', 'abc'])('"%s" teeth is rejected', (value) => {
  const teeth = openCycloidalForm();
  fireEvent.change(teeth, { target: { value } });
  expect(screen.getByText('Number of teeth must be a whole number')).toBeInTheDocument();
});
