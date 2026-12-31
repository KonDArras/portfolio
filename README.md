# Christos Karagiannis, portfolio

The site of a cloud engineer: experience, projects with their architecture, guides and a CV. Live at https://christos.kondarras.link.

Static HTML on S3 behind CloudFront. The pages are written in React and rendered when the site is built, so visitors download no framework.
Pages change with the browser's own View Transitions.

- `src/data.js`: all the words, and the architecture drawings as data
- `src/pages.jsx`: the pages
- `src/Diagram.jsx`: turns a project's data into a drawing
- `src/index.css`: all styles
- `public/`: photo, CV and icon

```
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
./renew_dist.sh <aws-profile> <s3-bucket> <cloudfront-id>    # builds and goes live
```
