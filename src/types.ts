export type app = {
  name: string,
} & (
  | { filename: string, command?: never }
  | { command: string, filename?: never }
)
export type apptype = {
  name: string,
  hint: string,
  apps: app[]
}
export type multiselect = {
  type: 'multiselect',
  name: string,
  message: string,
  choices: { title: string, value: app }[],
  hint: string
}
