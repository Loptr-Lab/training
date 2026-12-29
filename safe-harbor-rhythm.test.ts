// eslint-free dependency-free test of the public practice chart's timing logic.
const harbor = require('./docs/assets/safe-harbor/safe-harbor-rhythm.js');
test('chorus chart has sixteen targets, correct lanes, and replay starts empty', () => {
  const chart = harbor.makeChart();
  expect(chart).toHaveLength(16);
  expect(chart[0]).toMatchObject({time:38.4, lane:'pulse', bar:17, beat:1, state:'pending'});
  expect(chart[1].lane).toBe('backbeat');
  expect(chart[15].time).toBeCloseTo(47.4);
  for (const n of chart) expect(harbor.judge(chart,n.lane,n.time)).toBe(n);
  expect(chart.every((n: {state: string}) => n.state==='hit')).toBe(true);
  expect(harbor.makeChart().every((n: {state: string}) => n.state==='pending')).toBe(true);
});
test('wrong lane, early/late hit, duplicate and missed note are handled', () => {
  const chart = harbor.makeChart();
  expect(harbor.judge(chart,'backbeat',38.4)).toBeNull();
  expect(harbor.judge(chart,'pulse',37.8)).toBeNull();
  expect(harbor.judge(chart,'pulse',38.5)).toBe(chart[0]);
  expect(harbor.judge(chart,'pulse',38.5)).toBeNull();
  harbor.expire(chart,39.25);
  expect(chart[1].state).toBe('miss');
  expect(chart[2].state).toBe('pending');
});
