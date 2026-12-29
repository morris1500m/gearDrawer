import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

const preview = (container) => container.querySelector('#svgGroup');
const downloadLink = () => screen.getByText('Download DXF');

test.each(['', 'abc', '0', '-1'])('module "%s" shows an error and withdraws the previous gear', (value) => {
  const { container } = render(<App />);
  expect(preview(container)).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('module'), { target: { value } });
  expect(screen.getByText('Module must be a number greater than 0')).toBeInTheDocument();
  expect(preview(container)).not.toBeInTheDocument();
  expect(downloadLink()).not.toHaveAttribute('href');
});

test('too few teeth withdraws the previous gear, which returns once the input is valid', () => {
  const { container } = render(<App />);
  fireEvent.mouseDown(screen.getAllByRole('button', { expanded: false })[0]);
  fireEvent.click(within(screen.getByRole('listbox')).getByText(/^Cycloidal/));
  const teeth = screen.getByLabelText('wheel-teeth-number');
  fireEvent.change(teeth, { target: { value: '7' } });
  expect(preview(container)).not.toBeInTheDocument();
  expect(downloadLink()).not.toHaveAttribute('href');
  fireEvent.change(teeth, { target: { value: '12' } });
  expect(preview(container)).toBeInTheDocument();
  expect(downloadLink()).toHaveAttribute('href');
});
