// Reserve-band climber for the make.fun "Six-Hour Pump.fun Paper Trading
// Sprint" bounty (agent-fun/replay/v2).
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and
// the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
// Params are the dev-window sweep winner: stake 2.0 SOL at the 20 SOL reserve
// crossing, take-profit +50%, trailing stop 15% — net +0.4247 SOL, drawdown 9%.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
