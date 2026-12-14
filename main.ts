import { mkdirSync, writeFileSync } from 'fs';
// A deadpan resignation letter from the last three percent.
const line = "At 3%, I'm not dying — I'm resigning from your 2 a.m. doomscroll, 47 open tabs, and 'quick' videos since Tuesday.";
// Final verdict, delivered before the screen goes dark.
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
