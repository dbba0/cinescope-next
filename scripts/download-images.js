const https = require('https');
const fs = require('fs');
const path = require('path');

const outputDir = path.join(__dirname, '..', 'public', 'images');

const images = [
  { file: 'inception.jpg',     path: '/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg' },
  { file: 'dune.jpg',          path: '/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg' },
  { file: 'batman.jpg',        path: '/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg' },
  { file: 'eeaao.jpg',         path: '/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg' },
  { file: 'oppenheimer.jpg',   path: '/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
  { file: 'pastlives.jpg',     path: '/t/p/w500/k3waqVXSnvCZWfJYNtdamTgTtTA.jpg' },
  { file: 'parasite.jpg',      path: '/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
  { file: 'northman.jpg',      path: '/t/p/w500/aSSJMnHknzKjlZ6zybwD7eyJ4Po.jpg' },
  { file: 'barbie.jpg',        path: '/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg' },
  { file: 'tar.jpg',           path: '/t/p/w500/dRVAlaU0vbG6hMf2K45NSiIyoUe.jpg' },
  { file: 'asteroidcity.jpg',  path: '/t/p/w500/hfo7pvL9Fys7rocfL4VOzw9qDEQ.jpg' },
  { file: 'killers.jpg',       path: '/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg' },
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        fs.unlink(dest, () => {});
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        fs.unlink(dest, () => {});
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  const base = 'https://image.tmdb.org';
  let ok = 0;
  for (const img of images) {
    const url = base + img.path;
    const dest = path.join(outputDir, img.file);
    try {
      await download(url, dest);
      console.log(`✓ ${img.file}`);
      ok++;
    } catch (err) {
      console.error(`✗ ${img.file}: ${err.message}`);
    }
  }
  console.log(`\nDone: ${ok}/${images.length} images downloaded to public/images/`);
}

main();
