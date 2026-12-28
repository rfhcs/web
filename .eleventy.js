export const config = {
    dir: {
        input: "src",
        output: "_site",
        includes: "site/_includes",
        data: "site/_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
}

export default function (eleventyConfig) {
    const staticFiles = [
        'fonts/',
        'style/',
        '**/*.pdf',
    ];
    for (const file of staticFiles) {
        eleventyConfig.addPassthroughCopy(`${config.dir.input}/${file}`);
    }
    eleventyConfig.setNunjucksEnvironmentOptions({
        throwOnUndefined: true,
        autoescape: false,
    })
}