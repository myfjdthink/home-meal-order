import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  );
}

describe('merchant app', () => {
  it('shows merchant orders and can switch tabs', async () => {
    renderApp();

    expect(await screen.findByText('美华住家饭')).toBeInTheDocument();
    expect(await screen.findByText('李女士')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /冰箱\/库存/ }));

    expect(await screen.findByText('五花肉')).toBeInTheDocument();
  });
});
