import { runSync, schedule } from './run.ts';

const dir = process.env.SYNC_DIR ?? 'data';
if (process.argv.includes('--once')) {
  if ((await runSync({ full: true, dir })) === 'failed') process.exitCode = 1;
} else {
  await schedule({ run: (full) => runSync({ full, dir }) });
}
