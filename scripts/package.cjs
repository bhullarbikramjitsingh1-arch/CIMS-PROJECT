const { copyFile, mkdir, rm, writeFile } = require('node:fs/promises');
const { dirname, join } = require('node:path');
const postcss = require('postcss');
const tailwindcss = require('tailwindcss');
const tailwindConfig = require('../tailwind.config.cjs');

const root = join(__dirname, '..');
const dist = join(root, 'dist');
const files = ['index.html', 'styles.css', 'script.js', 'avatar.svg'];
const vendor = {
  'babel.js': join(dirname(require.resolve('@babel/standalone')), 'babel.min.js'),
  'chart.js': join(dirname(require.resolve('chart.js')), 'chart.umd.js'),
  'react.js': join(dirname(require.resolve('react')), 'umd', 'react.production.min.js'),
  'react-dom.js': join(dirname(require.resolve('react-dom')), 'umd', 'react-dom.production.min.js')
};

async function packageSite() {
  const { css } = await postcss([tailwindcss(tailwindConfig)]).process(
    '@tailwind base;\n@tailwind components;\n@tailwind utilities;',
    { from: undefined }
  );
  await rm(dist, { recursive: true, force: true });
  await mkdir(join(dist, 'vendor'), { recursive: true });
  await Promise.all([
    ...files.map(file => copyFile(join(root, file), join(dist, file))),
    ...Object.entries(vendor).map(([name, source]) => copyFile(source, join(dist, 'vendor', name))),
    writeFile(join(dist, 'tailwind.css'), css)
  ]);
}

packageSite().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
