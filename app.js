#!/usr/bin/env node
"use strict";

import { readFile } from "node:fs/promises";
import fs from "node:fs/promises";
import { argv } from "node:process";

async function getFileSize(file) {
  try {
    const stats = await fs.stat(file);
    return stats.size;
  } catch (error) {
    console.error(error.message);
  }
}

async function getNumLines(file) {
  try {
    const contents = await readFile(file, { encoding: "utf8" });
    return [...contents.matchAll(/\n/g)];
  } catch (error) {
    console.error(error.message);
  }
}

async function getNumWords(file) {
  try {
    const contents = await readFile(file, { encoding: "utf8" });
    const words = contents.split(/\s+/g);
    words.shift();
    words.pop();
    return words;
  } catch (error) {
    console.error(error.message);
  }
}

async function getNumCharacters(file) {
  try {
    const contents = await readFile(file, { encoding: "utf8" });
    return contents.length;
  } catch (error) {
    console.error(error.message);
  }
}

function getCommand() {
  return argv[2];
}

async function runCommand() {
  const command = getCommand();
  const filePath = argv.length === 3 ? argv[2] : argv[3];

  switch (command) {
    case "-c":
      const bytes = await getFileSize(filePath);
      console.log(`${bytes} ${filePath}`);
      break;
    case "-l":
      const count = await getNumLines(filePath);
      console.log(`${count.length} ${filePath}`);
      break;
    case "-w":
      const words = await getNumWords(filePath);
      console.log(`${words.length} ${filePath}`);
      break;
    case "-m":
      const contents = await getNumCharacters(filePath);
      console.log(`${contents} ${filePath}`);
      break;
    default:
      const numLines = await getNumLines(filePath);
      const numWords = await getNumWords(filePath);
      const numBytes = await getFileSize(filePath);
      console.log(
        `${numLines.length} ${numWords.length} ${numBytes} ${filePath}`,
      );
  }
}

runCommand();
