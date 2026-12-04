import { ReactElement, ReactNode } from 'react';
import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RenderOptions, render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import ko from '@/messages/ko.json';
import { THEME } from '@/shared/theme/theme';

interface ProviderOptions {
  locale?: string;
  messages?: Record<string, unknown>;
}

export function renderWithProviders(
  ui: ReactElement,
  {
    locale = 'ko',
    messages = ko,
    ...options
  }: ProviderOptions & Omit<RenderOptions, 'wrapper'> = {}
) {
  // 테스트마다 새 QueryClient → 캐시가 테스트 간에 공유되지 않음
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  const Wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <MantineProvider theme={THEME}>{children}</MantineProvider>
      </NextIntlClientProvider>
    </QueryClientProvider>
  );

  return render(ui, { wrapper: Wrapper, ...options });
}

export * from '@testing-library/react';
export { default as userEvent } from '@testing-library/user-event';
