"use strict";

import fs from "node:fs";
import { argv } from "node:process";

async function getFileSize() {
  try {
    const stats = await fs.stat("test.txt");
    console.log(stats.size);
  } catch (error) {
    console.error(error.message);
  }
}

getFileSize();
