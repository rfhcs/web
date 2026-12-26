export const config = {
    dir: {
        input: "src",
        output: "_site",
        includes: "site/_includes",
        layouts: "site/_layouts",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
}

export default function (eleventyConfig) {
    eleventyConfig.setNunjucksEnvironmentOptions({
        throwOnUndefined: true,
        autoescape: false,
    })
}