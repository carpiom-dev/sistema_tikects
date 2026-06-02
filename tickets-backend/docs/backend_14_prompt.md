# backend_14_prompt.md — Configuración de coverage con Jest

```
Actúa como un ingeniero DevOps con experiencia en Jest.

Genera únicamente la configuración de Jest para este proyecto TypeScript con las siguientes restricciones:

1. Agrega la sección "jest" en package.json (o un archivo jest.config.ts si lo prefieres).
2. Usa ts-jest como preset.
3. Configura collectCoverageFrom para incluir src/**/*.ts y excluir src/index.ts y src/config/*.
4. Establece el umbral de coverage mínimo al 80% para branches, functions, lines y statements (coverageThreshold).
5. Agrega los scripts en package.json: "test": "jest", "test:coverage": "jest --coverage".

No modifiques archivos de código fuente.
```