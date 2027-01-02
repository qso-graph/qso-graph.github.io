// What a reader sees for each product: its name, and the group a server is listed in.
// A repository missing here still appears, under its own name; a server goes to "More servers".
export const names = {
  'qso-graph-desktop': 'QSO Graph Desktop', 'qso-graph-trust': 'QG Trust', 'qso-graph-dxcluster': 'QG DX Cluster', 'qso-graph-interop': 'QG Interop',
  'qso-graph-sdk': 'QSO Graph SDK', 'qsp-client': 'QSP client', 'qso-graph-auth': 'QSO Graph Auth', 'qso-graph-lib': 'QSO Graph Lib',
};
export const nameOf = (repo) => names[repo] || repo;

// [server, the service or data it reads, what it needs to sign in]
export const serverGroups = [
  {title: 'Logbooks and callsigns', servers: [
    ['lotw-mcp', 'ARRL’s Logbook of The World', 'Your LoTW login'], ['qrz-mcp', 'QRZ.com', 'Your QRZ login; an API key for the logbook'],
    ['eqsl-mcp', 'eQSL.cc', 'Your eQSL login'], ['hamqth-mcp', 'HamQTH.com', 'Your HamQTH login for lookups']]},
  {title: 'On the air', servers: [
    ['pota-mcp', 'Parks on the Air', 'Nothing'], ['sota-mcp', 'Summits on the Air', 'Nothing'], ['iota-mcp', 'Islands on the Air', 'Nothing'],
    ['dxe-mcp', 'DXpeditions', 'Nothing'], ['netlogger-mcp', 'NetLogger', 'Your callsign'], ['omiss-mcp', 'OMISS nets and awards', 'Nothing']]},
  {title: 'Propagation and space', servers: [
    ['solar-mcp', 'NOAA space weather', 'Nothing'], ['wspr-mcp', 'WSPR, from wspr.live', 'Nothing'], ['ionis-mcp', 'IONIS-AI’s propagation data', 'Nothing; download the data first'],
    ['eme-mcp', 'Moonbounce, worked out on your computer', 'Nothing'], ['meteor-mcp', 'Meteor showers and scatter', 'Nothing']]},
  {title: 'Your station’s programs', servers: [
    ['jt-mcp', 'WSJT-X and related programs', 'Nothing'], ['n1mm-mcp', 'N1MM Logger+', 'Nothing'], ['qso-graph-contest-mcp', 'Contest calendar and rules', 'Nothing']]},
  {title: 'Reference data', servers: [
    ['adif-mcp', 'The ADIF specification', 'Nothing'], ['cq-zones-mcp', 'CQ zones', 'Nothing'], ['itu-zones-mcp', 'ITU zones', 'Nothing'], ['darc-dok-mcp', 'DARC DOKs', 'Nothing']]},
];
export function grouped(repos) {
  const known = new Set(serverGroups.flatMap((g) => g.servers.map(([repo]) => repo)));
  const more = repos.filter((repo) => !known.has(repo)).sort().map((repo) => [repo, '', '']);
  return [...serverGroups.map((g) => ({...g, servers: g.servers.filter(([repo]) => repos.includes(repo))})), {title: 'More servers', servers: more}].filter((g) => g.servers.length);
}
