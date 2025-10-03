module.exports = {
  default: {
    require: ["src/steps/**/*.ts", "src/support/**/*.ts"],
    format: [
      "@cucumber/pretty-formatter",
      "allure-cucumberjs/reporter"
    ],
    formatOptions: {
      "allure-cucumberjs/reporter": {
        resultsDir: "reports/allure-results"
      }
    },
    paths: ["src/features/**/*.feature"],
    publishQuiet: true,
    parallel: 1,
    requireModule: ["ts-node/register"]
  }
};