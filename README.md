# NexGen Solutions — company profile

A single-page company profile: hero, about, services, team and contact.

**Stack:** plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.

## Run it

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Structure

```
index.html          #home, #about, #services, #team, #contact
styles/
  variables.css     tokens
  base.css          reset
  components.css    cards, buttons
  sections.css      per-section layout
  main.css          imports
scripts/main.js     nav scroll state and section behaviour
```

## Known limits

- The contact form has no backend: it does not send anything.
- Team photos and copy are placeholders.
- No tests, no build pipeline, no deploy config.

## License

Not declared.
