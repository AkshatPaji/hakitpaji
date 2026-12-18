import { App } from "@slack/bolt"
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const PAJI_USER_ID = "U0A1P150L3V";
const ALLOWED_CHANNEL_ID = "C0CTMPCKY2F";

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

function getThreadOptions(message: any) {
    return message.thread_ts
        ? { thread_ts: message.thread_ts }
        : {};
}

    app.event('member_joined_channel', async ({ event, say }) => {

        if (event.channel !== ALLOWED_CHANNEL_ID) return;
        await say(`<@${event.user}> made a peak decision :hii:!`);
    });

    app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel !== ALLOWED_CHANNEL_ID) return;
        await say(`<@${event.user}> made me cry... they left :cryign:!`);
    });

    app.message(/paji/i, async ({ message, say }) => {
        if (!('channel' in message) || message.channel !== ALLOWED_CHANNEL_ID) return;
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('user' in message && message.user === PAJI_USER_ID) {
                await say({text: `You are my paji! :tbh_loveblush:`, ...getThreadOptions(message)});
            } else {
                await say({text: `My Paji is best! :blobby-heart::hehepepe:`, ...getThreadOptions(message)});
            }
        }
    });

    app.event('app_mention', async ({ event, say }) => {
        if (event.channel !== ALLOWED_CHANNEL_ID) return;
        if ('user' in event && event.user === PAJI_USER_ID) {
            await say({text: `hi cutie paji :smirky:!`, ...getThreadOptions(event)});
        } else {
            await say({text: `Talk to <@${PAJI_USER_ID}>, not me :doge-gun:`, ...getThreadOptions(event)});
        }
    })

    app.message(/jolly/i, async ({ message, say }) => {
        if (!('channel' in message) || message.channel !== ALLOWED_CHANNEL_ID) return;
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'message_changed' ||
            message.subtype === 'thread_broadcast'
        ) {
            if ('user' in message && message.user === PAJI_USER_ID) {
                await say({text: `you are so jolly arent you :woooo:`, ...getThreadOptions(message)});
            } else {
                await say({text: `LETS MAKE PAJI JOLLY :neocat_hug_haj_heart:`, ...getThreadOptions(message)});
            }
        }
    });  

    app.message(/happy/i, async ({ message, client }) => {
        if ('channel' in message && message.channel === ALLOWED_CHANNEL_ID && 'ts' in message) {
            await client.reactions.add({
                channel: message.channel,
                timestamp: message.ts,
                name: 'jolly',
            });
        }
    });

    app.message(/yay/i, async ({ message, client }) => {
        if ('channel' in message && message.channel === ALLOWED_CHANNEL_ID && 'ts' in message) {
            await client.reactions.add({
                channel: message.channel,
                timestamp: message.ts,
                name: 'yay2',
            });
        }
    });
    
    app.message('', async ({ message, say }) => {
        if (!('channel' in message) || message.channel !== ALLOWED_CHANNEL_ID) return;{
            if ('text' in message && typeof message.text === 'string') {
                const text = message.text.trim();
                const isAllCaps = text.length > 0 && /[A-Z]/.test(text) && text === text.toUpperCase();

                if (isAllCaps && 'user' in message && message.user === PAJI_USER_ID) {
                    await say({text: `u can shout master! :blobby-heart:`, ...getThreadOptions(message)});
                } else if (isAllCaps) {
                    await say({text: `STOP SHOUTING :angerydog:`, ...getThreadOptions(message)});
                }
            }
        }
    });

    export default { fetch: receiver.fetch };