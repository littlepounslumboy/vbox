// npm install axios
const axios = require("axios");

console.log(`
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⣤⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣬⣏⠦⣹⣟⠲⣄⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣔⣾⣿⣯⣮⣿⡿⣥⣎⣏⡔⣄⡀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣐⣾⣯⡟⣷⣿⡛⢳⣝⢻⣟⠗⠩⣍⡣⠦⣀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⣿⡳⣶⣿⡿⠿⠀⠀⠉⢻⣿⣷⣹⣷⢟⡠⠛⠉
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⢯⣋⣍⣟⣿⡳⡀⠀⢀⣶⣬⣇⡍⣇⡾⠁⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⠍⠞⡽⣙⣻⡿⣿⣿⢏⢝⣏⠗⠁⠀⠀⠀
⠀⠀⠀⠀⠀⢀⠄⠒⠛⠂⠓⠛⠒⢤⠀⠀⠀⠀⠀⠀⠀⠑⠊⡋⢏⣣⣇⢻⣫⢟⠅⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡏⠀⢠⡄⠀⣀⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⠯⣻⠀⢿⠁⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡇⠀⠸⡇⠀⣿⠀⠀⢸⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⠃⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀⠀⠀⣚⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣧⠀⠧⢄⣀⡞⠀⠀⡿⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠑⠚⡷⠛⠛⠛⡏⠉⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⣀⣀⡠⠄⠤⢄⣶⠧⠶⠢⠶⠷⠆⢤⠄⠤⠤⠄⠄⠄⠤⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⢇⠀⠀⠀⠀⢨⣏⡁⠀⠀⠀⠀⠀⠨⣠⠀⠀⠀⠀⠀⠀⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⢨⠀⠀⠀⠀⢰⠇⠂⠀⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀⠀⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠐⠄⠀⠀⠀⢰⡁⠂⠀⠀⠀⠀⠀⠀⡏⡀⠀⠀⠀⠀⠀⡂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⡃⠀⠀⠀⢘⣂⠠⠀⠀⠀⠀⠀⠀⠫⡂⠀⠀⠀⠀⠀⡃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⡃⠀⠀⠀⠘⡃⠊⠀⠀⠀⠀⠀⠀⢑⡇⠀⠀⠀⠀⠀⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠧⣀⡀⠀⠀⣇⣤⠄⣄⣄⣐⣀⣂⣒⡷⠀⠀⠀⢀⣀⡇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠈⠉⣿⠁⠀⠀⠀⡋⡀⠀⠀⠀⣛⠉⠉⠉⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⣁⡁⠀⠀⠀⡀⠅⠀⠀⠀⠥⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠠⡂⠀⠀⠀⢀⠁⠀⠀⠀⡃⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⢰⡅⠀⠀⠀⠀⡁⠀⠀⠀⢭⠂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠠⠀⠀⠀⠀⠀⡆⠀⠀⠀⡏⠀⠀⠀⠀// create by chat gpt!!+
`);

// ================= CONFIG =================
const token = "MTM5ODg5MTKMWUbskRb4bD0"; // User Token
const channelIds = ["1201051218735267910"]; // ใส่ ID ช่อง
const ignoreExtensions = [".png", ".jpg", ".jpeg", ".gif", ".mp4", ".mov", ".webm"];
const webhookUrl = "https://discord.com/api/webhooks/1445848"; // ใส่ Webhook ของคุณ
const summaryGif = "https://cdn.discordapp.com/attachments/1439567239421362186/1446179174606966805/17c7a11b17101c431296c1e36c3d95b5.gif?ex=69330acf&is=6931b94f&hm=6d722b2bb203d760b9480afbd1b6a7cb8bbecde26a50082ba6df61afdf051414&"; // ตัวอย่าง GIF
// ==========================================

async function fetchMessages(channelId, before) {
  const url = `https://discord.com/api/v9/channels/${channelId}/messages?limit=100${before ? `&before=${before}` : ""}`;
  try {
    const res = await axios.get(url, {
      headers: {
        Authorization: token,
      },
    });
    return res.data;
  } catch (err) {
    console.error(`Error fetching messages from channel ${channelId}:`, err.response?.data || err.message);
    return [];
  }
}

async function sendToWebhook(files) {
  if (files.length === 0) return;

  const embeds = files.map(f => ({
    title: f.name,
    url: f.url,
    description: `Channel ID: ${f.channel}`,
    color: 0xffffff, // สีขาว
  }));

  // Discord Webhook ส่ง 10 embed ต่อ request สูงสุด
  for (let i = 0; i < embeds.length; i += 10) {
    const chunk = embeds.slice(i, i + 10);
    try {
      await axios.post(webhookUrl, { embeds: chunk });
    } catch (err) {
      console.error("Error sending to webhook:", err.response?.data || err.message);
    }
  }
}

async function sendSummary(filesCount) {
  const summaryEmbed = {
    title: "**[!] — สรุปจำนวนไฟล์ที่เจอ** *!*",
    description: `[+] — พบไฟล์ทั้งหมด **${filesCount}** ไฟล์ที่ไม่ใช่รูป/วิดีโอ`,
    color: 0xffffff, // สีขาว
    image: { url: summaryGif },
  };

  try {
    await axios.post(webhookUrl, { embeds: [summaryEmbed] });
  } catch (err) {
    console.error("Error sending summary:", err.response?.data || err.message);
  }
}

async function main() {
  let allFiles = [];

  for (const channelId of channelIds) {
    let before;
    let more = true;

    while (more) {
      const messages = await fetchMessages(channelId, before);
      if (messages.length === 0) break;

      messages.forEach(msg => {
        if (msg.attachments && msg.attachments.length > 0) {
          msg.attachments.forEach(att => {
            const ext = att.filename.slice(att.filename.lastIndexOf(".")).toLowerCase();
            if (!ignoreExtensions.includes(ext)) {
              allFiles.push({ channel: channelId, name: att.filename, url: att.url });
            }
          });
        }
      });

      before = messages[messages.length - 1].id;
      if (messages.length < 100) more = false;
    }
  }

  console.log(`✅ พบไฟล์ทั้งหมด ${allFiles.length} ไฟล์ที่ไม่ใช่รูป/วิดีโอ`);
  await sendToWebhook(allFiles);
  await sendSummary(allFiles.length); // ส่งสรุปที่ embed สีขาวพร้อม gif
}

main();
