const express = require('express');
const app = express();
app.use(express.json());

const intents = [
  { name: "greeting", keywords: ["hi", "hello"], reply: "How can I help you?" },
  { name: "help", keywords: ["help", "support"], reply: "Tell me what you need help with." }
];

function findIntent(text) {
  text = text.toLowerCase();

  for (let intent of intents) {
    for (let kw of intent.keywords) {
      if (text.includes(kw)) {
        return intent;
      }
    }
  }

  return null; 
}

app.post('/message', (req, res) => {
  const message = req.body.text;

  if (!message) {
    return res.send({ reply: "Please send a message!" });
  }

  const intent = findIntent(message);

  if (intent) {
    return res.send({
      detectedIntent: intent.name,
      reply: intent.reply
    });
  }

  // default reply
  return res.send({
    detectedIntent: "none",
    reply: "Sorry, I did not understand."
  });
});

app.listen(3000, () => {
  console.log("code running on port 3000");
});
