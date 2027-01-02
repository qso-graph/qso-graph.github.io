import {readFileSync, existsSync} from 'node:fs';
import {grouped, nameOf} from './src/data/catalog.mjs';
const products = existsSync('./data/docs.json') ? JSON.parse(readFileSync('./data/docs.json')) : [];
const docId = (p, file) => `${p.section}/${p.repo}/${file.replace(/\.(md|mdoc|mdx)$/i, '')}`;
const entry = (section) => (p) => {
  const label = nameOf(p.repo);
  if (p.section !== section) return {type:'link', label, href:`/${p.section}/${p.repo}/`};
  const docs = Object.keys(p.sources).sort((a,b) => a === 'index.md' ? -1 : b === 'index.md' ? 1 : a.localeCompare(b));
  return docs.length === 1 ? {type:'doc', id:docId(p, docs[0]), label} : {type:'category', label, collapsed:true, items:docs.map(file => ({type:'doc', id:docId(p,file), ...(file === 'index.md' ? {label:'Overview'} : {})}))};
};
const items = (section) => products.filter(p => p.sections.includes(section)).sort((a,b) => nameOf(a.repo).localeCompare(nameOf(b.repo))).map(entry(section));
const serverItems = () => {
  const live = products.filter(p => p.sections.includes('mcp-servers'));
  return grouped(live.map(p => p.repo)).map(g => ({type:'category', label:g.title, collapsed:true, items:g.servers.map(([repo]) => entry('mcp-servers')(live.find(p => p.repo === repo)))}));
};
export default {docs: [
  {type:'doc', id:'index', label:'Overview'}, 'products', 'specification',
  ...[['applications','Applications'],['mcp-servers','MCP servers'],['libraries','Libraries'],['tools','Tools']].map(([section,label]) => ({type:'category', label, collapsed:true, items:[...(section === 'mcp-servers' ? [{type:'doc',id:'servers/index',label:'Overview'}, ...serverItems()] : items(section))]})).filter(x => x.items.length),
  {type:'doc', id:'getting-started', label:'Get started'}, {type:'doc', id:'credentials', label:'Set up your logins'}, {type:'doc', id:'architecture', label:'Architecture'}, {type:'doc', id:'testing', label:'Testing'}, {type:'doc', id:'security', label:'Security'},
  {type:'category', label:'About', collapsed:true, items:['about/index','about/contributing','about/attributions']},
]};
