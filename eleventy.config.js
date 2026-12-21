const yaml = require("js-yaml");

module.exports = function (eleventyConfig) {
  // Content lives in src/_data/*.yml
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));

  // Copied to the output as-is
  eleventyConfig.addPassthroughCopy({ public: "/" }); // favicons, manifest, CNAME
  eleventyConfig.addPassthroughCopy("static");
  eleventyConfig.addPassthroughCopy("games");

  return {
    dir: {
      input: "src",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
  };
};
