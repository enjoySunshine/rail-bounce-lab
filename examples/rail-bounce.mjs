import { bouncePoint } from '../src/utils/math.js';
import { Vector } from '../src/vector.js';

function num(n) {
  const r = Math.round(n * 1000000) / 1000000;
  return Object.is(r, -0) ? '0' : String(r);
}
function checkPair(p, x, y) {
  if (!p || Math.abs(p[0] - x) > 1e-6 || Math.abs(p[1] - y) > 1e-6) {
    throw new Error('point ' + p);
  }
}
checkPair(bouncePoint(4, 0), -4, 0);
checkPair(bouncePoint(4, 0, 0, 0), 4, 0);
checkPair(bouncePoint(3, -2, 0, -1), 3, 2);
checkPair(bouncePoint(5, 1, 1, 0), -5, 1);
checkPair(bouncePoint(0, -5, 3, 4), 4.8, 1.4);
checkPair(bouncePoint(0, 4, -1, 0), 0, 4);
checkPair(bouncePoint(3, -2, 0, -2), 3, 2);

function row(name, ball, cushion) {
  const ox = ball.x;
  const oy = ball.y;
  const out = cushion === undefined ? ball.bounce() : ball.bounce(cushion);
  if (ball.x !== ox || ball.y !== oy) throw new Error('ball moved');
  process.stdout.write(name + '\t' + num(ball.x) + '\t' + num(ball.y) + '\t' + num(out.x) + '\t' + num(out.y) + '\n');
  return out;
}
const a = new Vector(4, 0);
row('plain', a);
row('open', new Vector(4, 0), new Vector(0, 0));
row('floor', new Vector(3, -2), new Vector(0, -1));
row('rail', new Vector(5, 1), new Vector(1, 0));
row('slant', new Vector(0, -5), new Vector(3, 4));
row('skim', new Vector(0, 4), new Vector(-1, 0));
const thick = new Vector(0, -2);
row('thick', new Vector(3, -2), thick);
if (thick.x !== 0 || thick.y !== -2) throw new Error('cushion moved');
row('again', new Vector(4, 0));
if (a.x !== 4 || a.y !== 0) throw new Error('first ball moved');
