const { createTransformer } = require('ts-jest').default;

const transformer = createTransformer({
  tsconfig: {
    module: 'commonjs',
    moduleResolution: 'nodenext',
    esModuleInterop: true,
  },
});

// TypeScript's decorator metadata emit adds a dead `typeof X !== "undefined"`
// branch. Nest still receives the class, and coverage measures the code we ship.
const metadataBranch =
  /typeof \((_[\w$]+) = typeof ([\w$.]+) !== "undefined" && \2\) === "function" \? \1 : Object/g;

function stripMetadataBranch(code) {
  return code.replace(metadataBranch, '$2');
}

module.exports = {
  process(source, filename, options) {
    const result = transformer.process(source, filename, options);
    if (typeof result === 'string') {
      return stripMetadataBranch(result);
    }
    if (result && typeof result.code === 'string') {
      return { ...result, code: stripMetadataBranch(result.code) };
    }
    return result;
  },
  getCacheKey(source, filename, options) {
    return `${transformer.getCacheKey(source, filename, options)}:meta1`;
  },
};
