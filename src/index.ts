import { App } from "@slack/bolt"
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

    app.event('member_joined_channel', async ({ event, say }) => {
        await say(`<@${event.user}> made a peak decision :hii:!`);
    });

    app.event('member_left_channel', async ({ event, say }) => {
        await say(`<@${event.user}> made me cry... he left :cryign:!`);
    });

    app.message('paji', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`My Paji is best!`);
        }
    });

    app.event('app_mention', async ({ event, say }) => {
        await say(`Talk to paji, not me!`);
    })

    export default { fetch: receiver.fetch };