// Sun elevation over Espoo, good to a fraction of a degree (NOAA approximation).
const LAT = 60.205;
const LON = 24.656;
const RAD = Math.PI / 180;
const DAY = 86400000;

export const WIDTH = 1200;
export const HEIGHT = 200;
export const HORIZON = HEIGHT / 2;

export function elevation(ms) {
  const start = Date.UTC(new Date(ms).getUTCFullYear(), 0, 1);
  const g = ((2 * Math.PI) / 365) * ((ms - start) / DAY - 0.5);
  const eqTime =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const minutes = (ms % DAY) / 60000 + eqTime + 4 * LON;
  const hour = (minutes / 4 - 180) * RAD;
  const sin = Math.sin(LAT * RAD) * Math.sin(decl) + Math.cos(LAT * RAD) * Math.cos(decl) * Math.cos(hour);
  return Math.asin(sin) / RAD;
}

const localTime = (ms) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(ms);

const toY = (deg) => HORIZON - (deg / 58) * HORIZON;

/** Today's sun path in Espoo, from local midnight to midnight, plus where the sun is now. */
export function sunState(now) {
  const time = localTime(now);
  const [h, m] = time.split(':').map(Number);
  const midnight = now - (h * 60 + m) * 60000;
  const points = [];
  for (let i = 0; i <= 96; i++) {
    const y = toY(elevation(midnight + (i / 96) * DAY));
    points.push(`${((i / 96) * WIDTH).toFixed(1)},${y.toFixed(1)}`);
  }
  const deg = elevation(now);
  return {
    path: `M${points.join('L')}`,
    x: ((h * 60 + m) / 1440) * 100,
    y: (toY(deg) / HEIGHT) * 100,
    up: deg > -0.83,
    label: `Espoo ${time}, sun ${Math.abs(Math.round(deg))}° ${deg > -0.83 ? 'above' : 'below'} the horizon`,
  };
}
