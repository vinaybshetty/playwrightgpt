module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    requireModule: ["ts-node/register"],
    require: ["src/support/**/*.ts", "src/hooks/**/*.ts", "src/steps/**/*.ts"],
    format: ["progress"],
    parallel: 1
  }
};
