import { rest } from 'msw';

import { BASE_URL } from "env/config";
import { TokenInstruction } from "api/token";
import { LimitsSettings, VerificationMethod } from 'api/limits';

export const limitsState = {
  dailyLimit: 789,
  availableDailyAmount: 123,
  monthlyLimit: 5000,
  availableMonthlyAmount: 4334,
  verificationMethod: "SMS-CODE" as VerificationMethod
}

export const limitsMockHandlers = [
  rest.get<void, LimitsSettings>(`${BASE_URL}/banking/limits`, async (req, res, ctx) => {
    return res(
      ctx.json(limitsState),
    )
  }),
  rest.post<void, TokenInstruction>(`${BASE_URL}/banking/limits`, async (req, res, ctx) => {
    return res(
      ctx.json({
        instruction: "Podaj SMS kod",
        tokenId: "1111-2222-3333-4444"
      }),
    )
  }),
]
