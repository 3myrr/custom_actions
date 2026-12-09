import * as core from '@actions/core';

const who = core.getInput('who-to-greet');
console.log(`Hello ${who}!`);
core.setOutput('time', new Date().toTimeString());
