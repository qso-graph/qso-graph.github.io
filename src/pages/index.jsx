import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {Metric, Release} from '@site/src/components/SiteData';
import styles from './index.module.css';

const desktop = 'https://github.com/qso-graph/qso-graph-desktop/releases/latest';
const uses = [
  ['Get on the air', 'Your callsigns, your locations, band conditions, the sun and moon, and who is activating a park right now.'],
  ['Confirm your contacts', 'Sign and upload to Logbook of The World, with your key kept in your computer’s own credential store.'],
  ['Watch the bands', 'DX cluster, RBN and POTA spots in one live list, with a world map, the grey line and NCDXF beacons.'],
  ['Ask in plain language', 'Connect an AI assistant to your logbooks, POTA, SOTA, WSPR and space weather, and just ask.'],
];
const products = [
  ['QSO Graph Desktop', 'A home for your station on Windows, macOS and Linux.', '/applications/qso-graph-desktop/', 'qso-graph-desktop'],
  ['QG Trust', 'Sign and upload logs to Logbook of The World.', '/applications/qso-graph-trust/', 'qso-graph-trust'],
  ['QG DX Cluster', 'Live spots, a world map and space weather, in a terminal.', '/applications/qso-graph-dxcluster/', 'qso-graph-dxcluster'],
  ['QG Interop', 'Listen to, and simulate, the messages WSJT-X and other programs send.', '/applications/qso-graph-interop/', 'qso-graph-interop'],
];

export default function Home() {
  return (
    <Layout description="Free, open amateur radio software for your station, on Windows, macOS and Linux.">
      <main>
        <section className={styles.hero}>
          <div className={`container ${styles.heroGrid}`}>
            <div>
              <h1>Your station, in one place.</h1>
              <p className={styles.lede}>QSO Graph is free, open amateur radio software that works together: your callsigns, locations, logs, spots and band conditions, on your own computer.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={desktop}>Download QSO Graph Desktop</Link>
                <Link className={styles.secondary} to="/applications/qso-graph-desktop/">See what it does</Link>
              </div>
              <p className={styles.meta}>Version <Release repo="qso-graph-desktop" /> for Windows, macOS and Linux. No account needed.</p>
            </div>
            <img className={styles.shot} src="/assets/desktop-home.png" width="1100" height="685" alt="QSO Graph Desktop’s home page, showing the active callsign and location" />
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2>What you can do with it</h2>
            <div className={styles.four}>{uses.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.tint}`}>
          <div className="container">
            <h2>Programs</h2>
            <p className={styles.sub}>Each one works on its own. Use what suits you and ignore the rest.</p>
            <div className={styles.cards}>{products.map(([title, text, to, repo]) => <Link key={repo} className={styles.card} to={to}><h3>{title} <span><Release repo={repo} /></span></h3><p>{text}</p></Link>)}</div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={`container ${styles.split}`}>
            <div>
              <h2>Ask your AI assistant about ham radio</h2>
              <p>QSO Graph has <Metric name="server_count" /> MCP servers with <Metric name="tool_total" /> tools. They connect assistants such as Claude to QRZ, LoTW, eQSL, HamQTH, POTA, SOTA, IOTA, WSPR, NetLogger and more.</p>
              <p><Link to="/servers/">See the servers</Link> or <Link to="/getting-started/">set one up</Link></p>
            </div>
            <ul className={styles.asks}>
              <li>Which parks near me are on the air now?</li>
              <li>Has my contact with W1AW been confirmed on LoTW?</li>
              <li>How do the bands look this evening?</li>
            </ul>
          </div>
        </section>

        <section className={`${styles.section} ${styles.tint}`}>
          <div className={`container ${styles.three}`}>
            <div><h3>Your logins stay yours</h3><p>Passwords and keys are kept in your computer’s own credential store, never in files or logs. <Link to="/security/">How security works</Link></p></div>
            <div><h3>Your log goes anywhere</h3><p>Everything reads and writes ADIF, the format the whole hobby shares, so you’re never locked in. <Link to="/architecture/">How it fits together</Link></p></div>
            <div><h3>Free and open</h3><p>Licensed under the GPL, with all the code in the open. <Link href="https://github.com/qso-graph">QSO Graph on GitHub</Link></p></div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
