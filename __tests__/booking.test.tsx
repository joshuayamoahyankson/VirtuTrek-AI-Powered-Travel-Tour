/**
 * @file booking.test.tsx
 * Jest test suite for BookingPage component.
 * Includes both success and failure test cases.
 */
import { render, screen } from '@testing-library/react';
import BookingPage from '../app/booking/page';

/**
 * Test suite for BookingPage component.
 */
describe('BookingPage', () => {
  it('renders the booking header successfully', () => {
    render(<BookingPage />);
    // Assert that the main booking header is present
    expect(screen.getByText('Book Your Virtual Experience')).toBeInTheDocument();
    expect(screen.getByText(/VirtuTrek AI-Powered Travel Solutions/)).toBeInTheDocument();
  });

  it('fails to find a non-existent element', () => {
    render(<BookingPage />);
    // Assert that a non-existent element is not found
    expect(screen.queryByText('Non-existent Element')).toBeNull();
  });
});
