export async function run(){
  const install = Bun.spawn(['brew','install', '--cask', 'alacritty'])
  return await install.exited
}
