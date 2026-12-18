import { App } from "@slack/bolt"
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const PAJI_USER_ID = "U0A1P150L3V";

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

    app.message(/paji/i, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('user' in message && message.user === PAJI_USER_ID) {
                await say(`You are my paji! :tbh_loveblush:`);
            } else {
                await say(`My Paji is best! :blobby-heart::hehepepe:`);
            }
        }
    });

    app.event('app_mention', async ({ event, say }) => {
        if ('user' in event && event.user === PAJI_USER_ID) {
            await say(`hi cutie paji :smirky:!`);
        } else {
            await say(`Talk to paji, not me :doge-gun:`);
        }
    })

    app.message(/jolly/i, async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('user' in message && message.user === PAJI_USER_ID) {
                await say(`you are so jolly arent you :woooo:`);
            } else {
                await say(`LETS MAKE PAJI JOLLY :neocat_hug_haj_heart:`);
            }
        }
    });  

    app.message(/happy/i, async ({ message, client }) => {
        if (
            (message.subtype === undefined ||
                message.subtype === 'bot_message' ||
                message.subtype === 'message_changed' ||
                message.subtype === 'thread_broadcast') &&
            'channel' in message &&
            'ts' in message
        ) {
            await client.reactions.add({
                name: 'jolly',
                timestamp: message.ts,
                channel: message.channel,
            });
        }
    });
    
    app.message('', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('text' in message && typeof message.text === 'string') {
                const text = message.text.trim();
                const isAllCaps = text.length > 0 && /[A-Z]/.test(text) && text === text.toUpperCase();

                if (isAllCaps && 'user' in message && message.user === PAJI_USER_ID) {
                    await say(`u can shout master! :blobby-heart:`);
                } else if (isAllCaps) {
                    await say(`STOP SHOUTING :angerydog:`);
                }
            }
        }
    });

    export default { fetch: receiver.fetch };