import { createTRPCReact } from '@trpc/react-query';
import type { AppRouter } from '../../../amenstrong/server/routers';

export const trpc = createTRPCReact<AppRouter>();
