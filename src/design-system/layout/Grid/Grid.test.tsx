import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Grid, GridItem } from './Grid';

describe('Grid', () => {
  it('renders its items in order', () => {
    render(
      <Grid>
        <GridItem span={7}>First</GridItem>
        <GridItem span={5}>Second</GridItem>
      </Grid>,
    );
    const items = screen.getAllByText(/First|Second/);
    expect(items.map((el) => el.textContent)).toEqual(['First', 'Second']);
  });

  it('maps span and start to column classes', () => {
    render(
      <Grid>
        <GridItem span={8} start={3}>
          Wide
        </GridItem>
      </Grid>,
    );
    const item = screen.getByText('Wide');
    expect(item).toHaveClass('span8');
    expect(item).toHaveClass('start3');
  });
});
