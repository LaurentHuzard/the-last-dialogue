import test from 'node:test';
import assert from 'node:assert/strict';
import { IDBFactory } from 'fake-indexeddb';
import { applyCouncil, loadCouncil, startCouncil } from '../lib/council.ts';
import { durableCouncil } from '../lib/durable-council.ts';
import { archiveReading, dawns, isRainProtocol, JOURNAL_KEY, RAIN_PROTOCOL, readPages, rememberCouncil } from '../lib/forgotten-earth.ts';

function fixture() {
  const map = new Map();
  return { getItem: k => map.get(k) ?? null, setItem: (k,v) => map.set(k,v), removeItem: k => map.delete(k) };
}
function vote(store, piece, review) {
  const opened = startCouncil(store, 'scripted');
  const back = applyCouncil(store, opened, {type: 'deposit', piece: {...piece, review}});
  const motion = applyCouncil(store, back, {type: 'motion', proposal: 'construction'});
  return applyCouncil(store, motion, {type: 'vote', proposal: 'construction'});
}

test('a documentary source changes the reading of the bowls; only the existing mandate changes the ballot', () => {
  const onf = vote(fixture(), RAIN_PROTOCOL, 'record');
  const clinic = vote(fixture(), {demo: 'clinic'}, 'record');
  const pending = vote(fixture(), RAIN_PROTOCOL, 'defer');
  assert.ok(isRainProtocol(onf.archive));
  assert.ok(!isRainProtocol({...onf.archive, description: 'Un autre document.'}));
  assert.notEqual(archiveReading(onf.archive), archiveReading(clinic.archive));
  assert.deepEqual(onf.result.ballots, clinic.result.ballots);
  assert.equal(onf.result.support, 3);
  assert.equal(pending.result.support, 2);
  assert.equal(new Set(Object.values(dawns)).size, 4);
});

test('the delegate journal survives a new council, a cold restart and a repeated receipt', async () => {
  const mirror = fixture(), db = new IDBFactory();
  const commit = op => durableCouncil(mirror, op, true, db);
  const previous = vote(mirror, {demo: 'edge'}, 'defer'); // V0.2 completed before first V0.3 launch
  await commit(store => { rememberCouncil(store, loadCouncil(store)); startCouncil(store, 'llm'); });
  mirror.removeItem(JOURNAL_KEY);
  await commit(store => rememberCouncil(store, previous));
  assert.deepEqual(readPages(mirror).map(p => [p.id,p.passed,p.support]), [[previous.id,false,2]]);
  assert.equal(loadCouncil(mirror).mode, 'llm');
  assert.notEqual(loadCouncil(mirror).id, previous.id);
});

test('a damaged journal retains its bytes and leaves the actual receipt readable', () => {
  const store = fixture();
  store.setItem(JOURNAL_KEY, '{');
  const final = vote(store, RAIN_PROTOCOL, 'record');
  rememberCouncil(store, final);
  assert.equal(store.getItem(JOURNAL_KEY), '{');
  assert.deepEqual(loadCouncil(store).result, final.result);
  assert.throws(() => readPages(store));
});
