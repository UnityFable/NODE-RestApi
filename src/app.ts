import { envs } from './config/envs';
import { Server } from './presentation/server';

(() => {
  main();
})()

function main() {
  const server = new Server({
    port: envs.PORT,
    publicFolder: envs.PUBLIC_FOLDER,
  });

  server.start();
}