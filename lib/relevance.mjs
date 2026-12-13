// Shared with contributors. A routing decision can request a review, never change a guide.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isIP } from 'node:net';

export function publicReference(value) {
  if (typeof value!=='string' || value.length>2048 || !URL.canParse(value)) return false;
  const u=new URL(value);
  return u.protocol==='https:' && !u.username && !u.password && !u.port && !u.search &&
    u.hostname.includes('.') && !isIP(u.hostname) && !/\.(?:localhost|local)$/.test(u.hostname) && u.href===value;
}

export function validateReview(rule) {
  const allowed=['kind','publication','reference','fingerprint','reviewed_on','guides','topics','reason','field','value'];
  const list=a=>Array.isArray(a) && new Set(a).size===a.length &&
    a.every(id=>typeof id==='string' && /^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(id));
  if (!rule || Object.keys(rule).some(key=>!allowed.includes(key)) ||
      !['statement','record','field'].includes(rule.kind) ||
      !publicReference(rule.publication) || !publicReference(rule.reference) ||
      typeof rule.fingerprint!=='string' || !/^[a-f0-9]{64}$/.test(rule.fingerprint) ||
      typeof rule.reason!=='string' || !/^[^\r\n<>]{12,500}$/u.test(rule.reason.trim()) ||
      !list(rule.guides) || !list(rule.topics) || !rule.guides.length && !rule.topics.length ||
      !/^\d{4}-\d\d-\d\d$/.test(rule.reviewed_on) || !Number.isFinite(Date.parse(rule.reviewed_on)) ||
      new Date(rule.reviewed_on).toISOString().slice(0,10)!==rule.reviewed_on ||
      (rule.kind==='field' ? typeof rule.field!=='string' || !/^[\w.-]{1,64}$/.test(rule.field) ||
        typeof rule.value!=='string' || !rule.value || rule.value.length>256 : 'field' in rule || 'value' in rule)) {
    throw new Error('Expected a dated review with a public example, exact signal, reason and destination.');
  }
}

export async function readReviews(root) {
  const dir=join(root,'profiles/relevance');
  const entries=await readdir(dir,{withFileTypes:true}).catch(error=>{
    if (error.code==='ENOENT') return [];
    throw error;
  });
  const rules=[], errors=[];
  for (const entry of entries.sort((a,b)=>a.name.localeCompare(b.name))) {
    if (!entry.name.endsWith('.json')) continue;
    const id=entry.name.slice(0,-5);
    try {
      if (!entry.isFile() || !/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(id)) throw Error('Invalid review filename.');
      const rule=JSON.parse(await readFile(join(dir,entry.name),'utf8'));
      validateReview(rule);
      rules.push({...rule,id});
    } catch { errors.push({id,reason:'invalid_review'}); }
  }
  return {rules,errors};
}
