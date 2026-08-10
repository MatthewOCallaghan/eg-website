module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy({ "src/images": "images" });
    eleventyConfig.addPassthroughCopy({ "src/videos": "videos" });
    eleventyConfig.addPassthroughCopy({ "src/downloads": "downloads" });
    // Raw JS, so `npm run dev` alone has working scripts.
    // `npm run build` overwrites these with esbuild-minified versions afterwards.
    eleventyConfig.addPassthroughCopy({ "src/js": "js" });
    eleventyConfig.addPassthroughCopy({ favicons: "." });
    eleventyConfig.addPassthroughCopy("robots.txt");

    // Sass isn't part of Eleventy's own build (compiled separately via npm scripts),
    // but watch it here so `npm run dev`'s Eleventy dev server reloads when it changes.
    eleventyConfig.addWatchTarget("src/scss");
    eleventyConfig.addWatchTarget("src/js");

    return {
        dir: {
            input: "src/pages",
            includes: "../_includes",
            data: "../_data",
            output: "dist",
        },
    };
};
