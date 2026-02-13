import { config } from "./config";
import type { app, multiselect } from "./types";
import prompts from 'prompts';

async function load(file: string) {
  const module = await import(file);
  if (typeof module.run !== 'function') {
    throw new Error(`Script ${file} does not export run()`);
  }
  await module.run();
}
async function runCommand(command: string) {
  const process = Bun.spawn(['sh', '-c', command], {
    stdin: 'inherit',
    stdout: 'inherit',
    stderr: 'inherit'
  });
  const exitCode = await process.exited;
  if (exitCode !== 0) {
    throw new Error(`Command failed (${exitCode}): ${command}`);
  }
}
async function runApp(selected: app) {
  if ('command' in selected) {
    await runCommand(selected.command);
    return;
  }
  await load(selected.filename);
}
const multiChoices: multiselect[] = config.map((appHolder) => ({
  type: 'multiselect',
  name: appHolder.name,
  message: appHolder.name,
  choices: appHolder.apps.map((app) => ({ title: app.name, value: app })),
  hint: appHolder.hint
}));
(async () => {
  const response: Record<string, app[] | undefined> | null = await prompts(multiChoices);
  if (!response) {
    console.log('Prompt cancelled.');
    return;
  }
  const selectedApps = config.flatMap((appHolder) => response[appHolder.name] ?? []);

  if (selectedApps.length === 0) {
    console.log('No apps selected.');
    return;
  }

  for (const selected of selectedApps) {
    await runApp(selected);
  }
})()
