#!/usr/bin/env node
"use strict";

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

let arrIndex;
let command;

argv.forEach((val, index) => {
  if (val === "-c") {
    command = val;
    arrIndex = index + 1;
  }
});

function runCommand(command, arrIndex) {
  switch (command) {
    case "-c":
      const filePath = argv[arrIndex];
      getFileSize(filePath);
      break;
    case "-l":
      const filePath = argv[arrIndex];
      getFileSize(filePath);
      break;
  }
}

runCommand(command, arrIndex);
