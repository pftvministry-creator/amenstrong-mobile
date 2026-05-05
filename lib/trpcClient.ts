import { httpBatchLink } from '@trpc/client';
import { QueryClient } from '@tanstack/react-query';
import superjson from 'superjson';
import { trpc } from './trpc';

const BACKEND_URL = 'https://amenstrong-8j73fs4k.manus.space/api/trpc';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

export const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: BACKEND_URL,
      transformer: superjson,
      fetch: async (input, init) => {
        const response = await fetch(input, {
          ...init,
          credentials: 'include',
        });
        return response;
      },
    }),
  ],
});
