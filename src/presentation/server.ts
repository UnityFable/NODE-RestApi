import express from 'express';
import path from 'path';

interface Options {
  port: number;
  publicFolder?: string;
}

export class Server {
  private app = express();
  private readonly port: number;
  private readonly publicFolder: string;

  constructor(options: Options) {
    const { port, publicFolder = 'public' } = options;
    this.port = port;
    this.publicFolder = publicFolder;
  }

  async start() {
    //* Public Folder
    this.app.use(express.static(this.publicFolder));

    this.app.get('/{*any}', (req, res) => {
      const indexPath = path.join(import.meta.dirname, `../../${this.publicFolder}/index.html`);
      res.sendFile(indexPath);
    });

    this.app.listen(3000, () => {
      console.log('Server running on port 3000');
    });
  }
}