import express, { Router } from 'express';
import path from 'path';

interface Options {
  port: number;
  routes: Router;
  publicFolder?: string;
}

export class Server {
  private app = express();
  private readonly port: number;
  private readonly publicFolder: string;
  private readonly routes: Router;

  constructor(options: Options) {
    const { port, routes, publicFolder = 'public' } = options;
    this.port = port;
    this.routes = routes;
    this.publicFolder = publicFolder;
  }

  async start() {
    //* Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({ extended: true }));

    //* Public Folder
    this.app.use(express.static(this.publicFolder));

    //* Routes
    this.app.use(this.routes);

    //* SPA
    this.app.get('/{*any}', (req, res) => {
      const indexPath = path.join(import.meta.dirname, `../../${this.publicFolder}/index.html`);
      res.sendFile(indexPath);
    });

    this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}