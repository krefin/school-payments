// tests/sequencer.js
import Sequencer from "@jest/test-sequencer";
import path from "path";

export default class CustomSequencer extends Sequencer {
  sort(tests) {
    const order = [
      "auth.test.js",
      "students.test.js",
      "bills.test.js",
      "payments.test.js",
    ];

    const orderedTests = [];

    // loop sesuai urutan yang kita tentukan
    for (const file of order) {
      const found = tests.find((test) => path.basename(test.path) === file);
      if (found) {
        orderedTests.push(found);
      }
    }

    return orderedTests;
  }
}
