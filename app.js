#!/usr/bin/env node
"use strict";

import { readFile } from "node:fs/promises";
import fs from "node:fs/promises";
import { argv } from "node:process";

async function getFileSize(file) {
  try {
    const stats = await fs.stat(file);
    console.log(`${stats.size} ${file}`);
  } catch (error) {
    console.error(error.message);
  }
}

async function getNumLines(file) {
  try {
    const contents = await readFile(file, { encoding: "utf8" });
    const count = [...contents.matchAll(/\n/g)];
    console.log(`${count.length} ${file}`);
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
    console.log(`${words.length} ${file}`);
  } catch (error) {
    console.error(error.message);
  }
}

async function getNumCharacters(file) {
  try {
    const contents = await readFile(file, { encoding: "utf8" });
    console.log(`${contents.length} ${file}`);
  } catch (error) {
    console.error(error.message);
  }
}

let arrIndex;
let command;

argv.forEach((val, index) => {
  if (val === "-c") {
    command = val;
    arrIndex = index + 1;
  }

  if (val === "-l") {
    command = val;
    arrIndex = index + 1;
  }

  if (val === "-w") {
    command = val;
    arrIndex = index + 1;
  }

  if (val === "-m") {
    command = val;
    arrIndex = index + 1;
  }
});

function runCommand(command, arrIndex) {
  const filePath = argv[arrIndex];
  switch (command) {
    case "-c":
      getFileSize(filePath);
      break;
    case "-l":
      getNumLines(filePath);
      break;
    case "-w":
      getNumWords(filePath);
      break;
    case "-m":
      getNumCharacters(filePath);
      break;
  }
}

runCommand(command, arrIndex);
