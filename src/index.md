---
title: "@rey"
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
        padding-right: var(--s1);
        }
</style>

# **Rey Stone**

*graduate student of computer science at the University of Colorado Boulder.*

<div>
{%- for link in links %}
<span class="links">
    <a href="{{ link.url }}" rel="external nofollow" target="_blank">{{ link.name }}</a>
</span>
{%- endfor %}
</div>