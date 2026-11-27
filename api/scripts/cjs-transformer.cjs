const crypto = require('node:crypto');
const fs = require('node:fs');
const ts = require('typescript');
const { pathToFileURL } = require('node:url');

const transformerSource = fs.readFileSync(__filename);

module.exports = {
  getCacheKey(source, filename) {
    return crypto
      .createHash('sha1')
      .update(transformerSource)
      .update(source)
      .update(filename)
      .digest('hex');
  },
  process(source, filename) {
    const result = ts.transpileModule(source, {
      fileName: filename,
      compilerOptions: {
        allowJs: true,
        esModuleInterop: true,
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    });
    const code = result.outputText
      .replaceAll('import.meta.url', JSON.stringify(pathToFileURL(filename).href))
      .replace(/\b(const|let|var) require\b/g, '$1 __unusedRequire');
    return { code };
  },
};
