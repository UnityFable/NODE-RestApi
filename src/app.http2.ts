import http2 from 'http2';
import fs from 'fs';

const server = http2.createSecureServer({
  key: fs.readFileSync('./keys/server.key'),
  cert: fs.readFileSync('./keys/server.crt'),
}, (req, res) => {
  console.log(req.url);

  // res.writeHead(200, { 'Content-type': 'text/html' });
  // res.write('<h1>Hola Mundo!</h1>');
  // res.end();

  // const data = { name: 'Jhon Doe', age: 30, city: 'New York' };
  // res.writeHead(200, { 'Content-Type': 'application/json' });
  // res.end(JSON.stringify(data));

  if (req.url === '/') {
    const htmlFile = fs.readFileSync('./public/index.html');
    res.writeHead(200, { 'Content-type': 'text/html' });
    res.end(htmlFile);
  } else {
    res.writeHead(404, { 'Content-type': 'text/html' });
    res.end();
  }
});

server.listen(8080, () => {
  console.log('Server running on port 8080')
});