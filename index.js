require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

// Ping command
app.command("/lh44-ping", async ({ ack, respond }) => {
  // ...
});

// ⬇️ ADD THE HELP COMMAND HERE
app.command("/lh44-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text: `Available Commands:
/lh44-ping - Check bot latency
/lh44-catfact - Get a cat fact
/lh44-joke - Get a random joke`
  });
});

app.command("/lh44-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({
      text: `🐱 Cat Fact:\n${response.data.fact}`
    });
  } catch (err) {
    await respond({
      text: "Failed to fetch a cat fact."
    });
  }
});

app.command("/lh44-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");

    await respond({
      text: `${response.data.setup}

${response.data.punchline}`
    });
  } catch (err) {
    await respond({
      text: "Failed to fetch a joke."
    });
  }
});


(async () => {
  await app.start();
  console.log("Bot is running!");
})();