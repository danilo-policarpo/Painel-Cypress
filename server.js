const express = require('express');
const { spawn } = require('child_process');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint para rodar testes
app.post('/run-test', (req, res) => {
  const { testFile } = req.body;
  const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';

  const args = ['cypress', 'run', '--reporter', 'json'];
  if (testFile && testFile !== 'all') {
    // monta caminho completo
    args.push('--spec', path.join('cypress', 'e2e', 'api', testFile));
  } else {
    args.push('--spec', path.join('cypress', 'e2e', 'api', '**/*.*'));
  }

  const cypress = spawn(npxCmd, args, { shell: true });

  let output = '';
  cypress.stdout.on('data', (data) => output += data.toString());
  cypress.stderr.on('data', (data) => output += data.toString());

  cypress.on('close', (code) => {
    try {
      // Extrai o JSON gerado pelo reporter
      const jsonStart = output.indexOf('{');
      const jsonEnd = output.lastIndexOf('}') + 1;
      const jsonStr = output.substring(jsonStart, jsonEnd);
      const json = JSON.parse(jsonStr);
      res.json(json);
    } catch (e) {
      // Se falhar, retorna o output bruto
      res.json({ code, output });
    }
  });
});

const PORT = 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
