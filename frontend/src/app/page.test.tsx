import { render, screen } from '@testing-library/react';
import Home from './page';

jest.mock('./search-panel', () => ({
  SearchPanel: () => <div>Search panel</div>
}));

describe('Home page', () => {
  it('shows the main title', () => {
    render(<Home />);
    expect(screen.getByText(/Find the right test/i)).toBeTruthy();
  });
});
