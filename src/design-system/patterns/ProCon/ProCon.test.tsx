import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProCon } from './ProCon';

describe('ProCon', () => {
  it('announces each point as a pro or a con, so colour is never the only signal', () => {
    render(<ProCon pros={['Fast']} cons={['Costly']} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('Pro: Fast');
    expect(items[1]).toHaveTextContent('Con: Costly');
  });

  it('renders nothing for an empty side', () => {
    render(<ProCon pros={['Fast']} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });
});
