import axios from "axios";

export const sendWebhook = async (url, payload) => {
//   console.log("Sending webhook to:", url);
//   console.log("Payload:", payload);
  try {
    await axios.post(url, payload);
  } catch (err) {
    console.log("Webhook failed");
  }
};

