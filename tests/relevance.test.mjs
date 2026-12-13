import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { readReviews, validateReview } from '../lib/relevance.mjs';

test('each contribution is a dated review with one unambiguous fingerprint',async()=>{
  const {rules,errors}=await readReviews(fileURLToPath(new URL('../',import.meta.url)));
  assert.deepEqual(errors,[]);
  assert.equal(new Set(rules.map(r=>r.fingerprint)).size,rules.length,'Merge the reasons and destinations for a shared signal.');
});

test('a contribution cannot carry credentials, arbitrary actions or an empty destination',()=>{
  const review={kind:'statement',publication:'https://example.org/news/1',reference:'https://example.org/issues/1',
    fingerprint:'a'.repeat(64),reviewed_on:'2026-10-02',guides:['demo.task'],topics:[],reason:'Check the build configuration.'};
  validateReview(review);
  for (const input of [{guides:[]},{publication:'https://example.org/?token=private'},
    {reference:'https://user@example.org/'},{reason:''},{reviewed_on:'2026-02-31'},
    {fingerprint:'invalid'},{command:'anything'},{topics:['../outside']},{value:'1.0'}]) {
    assert.throws(()=>validateReview({...review,...input}));
  }
});
