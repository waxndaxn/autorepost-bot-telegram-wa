require("dotenv").config();

    const Parser = require("rss-parser");
    const axios = require("axios");
    const cron = require("node-cron");

    const parser = new Parser();

    const RSS_URL = process.env.RSS_URL;
    const FONNTE_TOKEN = process.env.FONNTE_TOKEN;
    const TARGET_WA = process.env.TARGET_WA;

    let lastTitle = "";

    async function checkRSS() {

      const feed = await parser.parseURL(RSS_URL);
      const latest = feed.items[0];

      if (!latest) return;

      if (latest.title !== lastTitle) {

        lastTitle = latest.title;

        const title = (latest.title || "").replace("[Photo]", "").trim();
        const desc = latest.contentSnippet || "";

        let image = "";

        if (latest.content) {
          const match = latest.content.match(/<img[^>]+src="([^">]+)"/);
          if (match) {
            image = match[1];
          }
        }

        const message = `📢 *Project Update*

${title}

${desc}`;

        await axios.post(
          "https://api.fonnte.com/send",
          {
            target: TARGET_WA,
            message: message,
            url: image
          },
          {
            headers: {
              Authorization: FONNTE_TOKEN
            }
          }
        );

        console.log("News sent to WhatsApp");
      }
    }

    cron.schedule("*/1 * * * *", () => {
      checkRSS();
    });