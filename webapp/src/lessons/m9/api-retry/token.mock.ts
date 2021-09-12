import { rest } from 'msw';

import { BASE_URL } from "env/config";
import { TokenConfirmation, TokenInstruction } from "api/token";

export const tokenMockNetworkErrorHandlers = [
  rest.post<void, TokenInstruction>(`${BASE_URL}/banking/token`, async (req, res, ctx) => {
    return res.networkError('Failed to connect')
  }),
  rest.post<TokenConfirmation, void>(`${BASE_URL}/banking/token/:tokenId`, async (req, res, ctx) => {
    return res.networkError('Failed to connect')
  }),
]
