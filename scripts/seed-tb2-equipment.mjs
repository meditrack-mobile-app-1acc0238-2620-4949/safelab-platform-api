import { randomUUID } from 'node:crypto';
const args = new Set(process.argv.slice(2));
const sample = [
 ['Reagent refrigerator','Cold Storage','Reagent storage'],['Ultra-low sample freezer','Cold Storage','Biobank'],['Plasma freezer','Cold Storage','Blood bank'],['Vaccine refrigerator','Cold Storage','Vaccination stock'],['Microbiology incubator','Equipment','Microbiology'],['Pharmaceutical cold chamber','Cold Storage','Cold room'],['PCR reagent refrigerator','Reagent Storage','PCR room'],['Stability test chamber','Equipment','Quality control'],['Enzyme freezer','Cold Storage','Enzyme storage'],['Temperature-controlled transport box','Equipment','Dispatch'],['Insulin refrigerator','Pharmaceutical Storage','Medication stock'],['Culture media refrigerator','Cold Storage','Culture preparation'],['Reference sample freezer','Cold Storage','Reference materials'],['Calibration chamber','Equipment','Metrology'],['Serum sample refrigerator','Cold Storage','Sample reception'],['Antibiotic storage cabinet','Pharmaceutical Storage','Pharmacy stock'],['Diagnostic kit refrigerator','Reagent Storage','Diagnostic supplies'],['Backup cold room','Cold Storage','Backup storage'],['Environmental humidity chamber','Equipment','Environmental testing'],['Quality-control sample freezer','Cold Storage','QC samples']
];
const facilityId = process.env.SAFELAB_DEMO_FACILITY || '<select a facility>';
const rows = sample.map(([name,category,room],i)=>({name:`TB2-DEMO ${String(i+1).padStart(2,'0')} · ${name}`,category,facilityId,storageUnit:room,location:room+' / Demo zone '+(i+1),status:'compliant'}));
if(!args.has('--apply') && !args.has('--crud')) {console.log(JSON.stringify(rows,null,2));console.log('DRY RUN only. Set explicit environment variables and use --apply or --crud.');process.exit(0);}
if(args.has('--apply') && args.has('--crud')) throw Error('Choose one operation');
const base = process.env.SAFELAB_API_BASE_URL?.replace(/\/$/,'');
const token = process.env.SAFELAB_DEMO_TOKEN;
const org = process.env.SAFELAB_DEMO_ORG;
if(!base || !token || !org || !process.env.SAFELAB_DEMO_FACILITY || process.env.SAFELAB_DEMO_CONFIRM !== 'YES_TEST_TENANT') throw Error('Set SAFELAB_API_BASE_URL, SAFELAB_DEMO_TOKEN, SAFELAB_DEMO_ORG, SAFELAB_DEMO_FACILITY, SAFELAB_DEMO_CONFIRM=YES_TEST_TENANT');
const url = new URL(base); if(url.protocol !== 'https:' && !(url.protocol==='http:' && ['localhost','127.0.0.1'].includes(url.hostname))) throw Error('HTTPS required outside localhost');
if(!url.pathname.endsWith('/api/v1') || url.search || url.hash)throw Error('Expected API base ending in /api/v1');
async function api(path,method='GET',body){
 const response=await fetch(base+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','Accept-Language':'en'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(90000),redirect:'error'});
 const text=await response.text(); if(!response.ok)throw Error(`${method} ${path}: HTTP ${response.status}`);
 return text?JSON.parse(text):null;
}
const me=await api('/auth/me');
if(me.role!=='organizationAdmin' || me.organizationId!==org)throw Error('Use an organizationAdmin token for the explicitly selected demo tenant');
const facilities=await api('/facilityassets/facilities');
if(!facilities.some(f=>f.id===facilityId && f.organizationId===org))throw Error('Facility is not in the chosen demo tenant');
if(args.has('--crud')){
 let id;
 try{
  const created=await api('/facilityassets/assets','POST',{...rows[0],name:'TB2-CRUD '+randomUUID()});id=created.id;
  if(!id || created.organizationId!==org)throw Error('Unexpected created asset');
  const read=await api('/facilityassets/assets/'+encodeURIComponent(id));if(read.id!==id)throw Error('Read failed');
  const updated=await api('/facilityassets/assets/'+encodeURIComponent(id),'PATCH',{location:'TB2 validated location'});if(updated.location!=='TB2 validated location')throw Error('Update failed');
  await api('/facilityassets/assets/'+encodeURIComponent(id),'DELETE');id=null;
  console.log('PASS: authenticated CREATE / READ / UPDATE / DELETE. Audit entries remain.');
 }finally{if(id){try{await api('/facilityassets/assets/'+encodeURIComponent(id),'DELETE');}catch{console.error('Cleanup required for test asset ID:',id);}}}
}else{
 const existing=await api('/facilityassets/assets');const names=new Set(existing.map(r=>r.name));let count=0;
 for(const row of rows){if(names.has(row.name))continue;const created=await api('/facilityassets/assets','POST',row);console.log('Created',created.id,row.name);count++;}
 console.log('New records:',count,'; re-running skips exact demo names. No deletes performed.');
}
