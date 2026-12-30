# Christos Karagiannis, portfolio

A static site for S3 and CloudFront. The page is one freedive: it starts at the surface and ends on the seabed.

- `src/data.js`: all the words. Edit here. Add to `projects` and a Projects section appears.
- `src/Page.jsx`: the page, written in React and rendered to plain HTML when it is built. Visitors download no framework.
- `src/dive.js`: the small script for the diver, the release drawing and the plankton.
- `src/index.css`: all styles.
- `public/`: photo and CV.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
./renew_dist.sh <aws-profile> <s3-bucket> <cloudfront-id>    # builds and goes live
```

## Design rules

1. **One idea: the dive.** Depth is how far down the page you are. A new section belongs somewhere on the line.
2. **Colour is depth.** Coral sky, green water that darkens on the way down, sand at the bottom. Orange is kept for the buoy, the diver and the main action.
3. **Motion means something.** The diver shows where you are, the drawing shows a release. All of it stops for people who ask for less motion.
4. **Plain words.** First person, specific, nothing that is not in the CV.
5. **Readable first.** Text passes 4.5:1, everything works from the keyboard, and the words are in the HTML without any script.
