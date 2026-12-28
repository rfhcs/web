---
title: "rey stone"
layout: home.njk
links:
    - name: linkedin
      url: https://linkedin.com/in/rfhcs
    - name: github
      url: https://github.com/rfhcs
    - name: resume
      url: /docs/resume.pdf
---

<style>
    .links{
        padding-right: var(--s2);
        }
    h1 {
        font-size: var(--s3);
    }
</style>

# rey stone

*graduate student studying computer science at the university of colorado boulder.*

<div>
{%- for link in links %}
<a href="{{ link.url }}" rel="external nofollow" target="_blank" class="links">{{ link.name }}</a>
{%- endfor %}
</div>