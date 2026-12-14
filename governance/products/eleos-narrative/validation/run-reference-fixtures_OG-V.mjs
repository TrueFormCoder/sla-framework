import {readFileSync} from 'node:fs';
import {assess} from './anubis-reference-v0.1_OG-V.mjs';
const {cases}=JSON.parse(readFileSync(new URL('./anubis-reference-fixtures-v0.1_OG-V.json',import.meta.url),'utf8'));
let failed=0; for(const c of cases){const actual=assess(c.input); const pass=Object.entries(c.expected).every(([k,v])=>actual[k]===v); console.log(c.id,pass?'PASS':'FAIL');if(!pass)failed++;} console.log(cases.length-failed+'/'+cases.length);process.exitCode=failed?1:0;
