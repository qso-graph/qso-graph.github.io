import React from 'react';
import products from '@site/data/docs.json';
import servers from '@site/data/servers.json';
import {grouped, nameOf} from '@site/src/data/catalog.mjs';
export function Metric({name, package: pkg}) {
  const s = servers[pkg];
  if (pkg && !s) throw new Error(`Missing package data: ${pkg}`);
  const values = {server_count: () => Object.values(servers).filter(s => s.kind === 'server').length, tool_total: () => Object.values(servers).reduce((n,s) => n + s.tools.length, 0), version: () => s.version, tools: () => s.tools.length, ci_badge: () => <a href={`https://github.com/qso-graph/${s.repo}/actions/workflows/ci.yml`}><img alt="CI" src={`https://github.com/qso-graph/${s.repo}/actions/workflows/ci.yml/badge.svg`} /></a>};
  if (!values[name]) throw new Error(`Unknown metric: ${name}`);
  return values[name]();
}
export function Release({repo}) {
  const p = products.find(p => p.repo === repo);
  if (!p) throw new Error(`No release data: ${repo}`);
  return p.tag.replace(/^v/, '');
}
export function Products() {
  return <>{[['applications','Applications'],['mcp-servers','MCP servers'],['libraries','Libraries'],['tools','Tools']].map(([section,title]) => <React.Fragment key={section}><h2 id={section}>{title}</h2><table><thead><tr><th>Product</th><th>What it is</th><th>Version</th></tr></thead><tbody>{products.filter(p => p.sections.includes(section)).sort((a,b) => a.repo.localeCompare(b.repo)).map(p => <tr key={p.repo} id={p.section === section ? p.repo : `${section}-${p.repo}`}><td><a href={`/${p.section}/${p.repo}/`}>{nameOf(p.repo)}</a></td><td>{p.description}</td><td><a href={`https://github.com/qso-graph/${p.repo}/releases/tag/${encodeURIComponent(p.tag)}`}>{p.tag}</a></td></tr>)}</tbody></table></React.Fragment>)}</>;
}
export function Servers({group}) {
  const live = products.filter(p => p.section === 'mcp-servers').map(p => p.repo);
  const found = grouped(live).find(g => g.title === group);
  if (!found) { if (group === 'More servers') return null; throw new Error(`No servers in group: ${group}`); }
  const more = group === 'More servers';
  return <>{more && <h3>{group}</h3>}<table className="servers"><thead><tr><th>Server</th><th>What it reads</th><th>Sign-in</th><th>Tools</th></tr></thead><tbody>{found.servers.map(([repo, reads, signIn]) => {
    const server = Object.values(servers).find(s => s.repo === repo);
    return <tr key={repo}><td><a href={`/mcp-servers/${repo}/`}>{repo}</a></td><td>{reads || products.find(p => p.repo === repo).description}</td><td>{signIn || 'See its page'}</td><td>{server ? server.tools.length : ''}</td></tr>;
  })}</tbody></table></>;
}
