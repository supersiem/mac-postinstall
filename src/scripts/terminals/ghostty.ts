export async function run(){
  const install = Bun.spawn(['brew','install', '--cask', 'ghostty'])
  return await install.exited
}
