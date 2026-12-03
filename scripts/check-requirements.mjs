import {readFileSync} from 'node:fs';

const requirementsUrl = 'https://docs.churchcrm.io/installation/system-requirements';
const locales = ['', 'ar/', 'de/', 'es/', 'fr/', 'pt/', 'ru/', 'zh/'];
const pages = locales.flatMap(locale => [
  `public/${locale}faq.html`,
  `public/${locale}install.html`,
]);
pages.push('public/llms.txt');

const missingLinks = pages.filter(path => !readFileSync(path, 'utf8').includes(requirementsUrl));
if (missingLinks.length) {
  console.error(`Missing system requirements link in ${missingLinks.join(', ')}`);
  process.exit(1);
}
console.log('System requirements link is present on all installation and FAQ pages and in llms.txt.');
