# Goonsette Discord Bot

Tiny Discord bot for guild officer stuff, RaiderHub channels, editable guild links, and a couple of definitely-normal things.

Built with `discord.js`. Hosted on Railway. Held together with code, spite, and a persistent volume so edited JSON does not vanish into the void.

## What It Does

- posts the RaiderHub info embed from `guildMessage.json`
- lets officers edit stored links with `.edit`
- replaces `{{linkName}}` placeholders in embeds with real links
- creates numbered private RaiderHub channels with `.newraiderhub`
- adds a mentioned raider to a RaiderHub channel with `.addraider @user`
- renames the RaiderHub channel after the added member
- has R34 commands restricted to specific channels
- stores live-edited JSON on Railway volume storage

## Commands

### `.raiderhub`

Posts the full RaiderHub message from `guildMessage.json`.

### `.links`

Posts only the important links embed.

### `.edit fieldName <https://new-link>`

Overrides a link for all servers. Set it to the current template URL to clear the override.

Editable fields:

```txt
absenceForm
consumableRequestForm
raidAssignments
thatsMyBis
wowSims
```

Example:

```txt
.edit raidAssignments <https://docs.google.com/spreadsheets/d/example>
```

Needs the allowed officer role.

### `.newraiderhub`

Creates a new private RaiderHub channel in a configured RaiderHub category in the server where the command is used. If the current category is configured, it uses that category; otherwise, it uses the first configured category found in this server.

It names them automatically:

```txt
new-raider-hub-1
new-raider-hub-2
new-raider-hub-3
```

No channel name needed. Do not get creative. The bot has a system.

### `.addraider @user`

Adds a real mentioned Discord user to the current RaiderHub channel and renames the channel after them.

Use a real mention:

```txt
.addraider @TheirDiscordAccount
```

Not plain text:

```txt
.addraider TheirDisplayName
```

The bot needs the actual Discord mention so it can find the member ID and set channel permissions.

### `.r34 <tags>`

Searches R34 by tags and posts a random result.

Example:

```txt
.r34 kaine_(nier)
```

Only works in the allowed R34 channels.

### `.random`

Gets a random R34 post, with blocked tags filtered out.

Only works in the allowed R34 channels.

## Setup

Install dependencies:

```bash
npm install
```

Start locally:

```bash
npm start
```

Format the code:

```bash
npm run format
```

Syntax check:

```bash
node --check goonsetteDiscordBot.js
```

## Multiple Servers

In `goonsetteDiscordBot.js`, add each server's RaiderHub category ID to `raiderHubCategoryIds` and its officer role ID to `allowedRoles`. Keep IDs as quoted strings.

`.newraiderhub` only selects categories in the server where it is used. `.addraider` works in any configured RaiderHub category, and `.postallrh` refreshes only the category where it is run.

The bot must be invited to each server with the required permissions. All servers currently share the RaiderHub message and editable links from `guildMessage.json`.

## Environment Variables

Do not commit `.env`. Seriously. Tiny siren.

Required variables:

```env
DISCORD_BOT_TOKEN=your_discord_bot_token
RULE34_USER_ID=your_rule34_user_id
RULE34_API_KEY=your_rule34_api_key
RANDOM_URL=https://rule34.xxx/index.php?page=post&s=random
```

Railway variables go in the Railway dashboard, not in GitHub.

## Railway Notes

The bot reads embeds, components and default links from the deployed `guildMessage.json`. Mount the Railway volume at `/app/data`. The bot uses `RAILWAY_VOLUME_MOUNT_PATH` to store Discord edits in `guildLinkOverrides.json`. Local runs store overrides beside the template.

On first startup, differing links from the old volume copy of `guildMessage.json` become overrides. The original stays untouched. Only fields defined in the current template are active.

## Discord Permissions

The bot needs enough permissions to:

- read messages
- send messages
- send embeds
- manage channels
- edit channel permission overwrites

Also enable Message Content Intent in the Discord Developer Portal, because this bot uses prefix commands like `.raiderhub`.

## Notes For Future Me

- Channel IDs and role IDs are strings. Keep the quotes.
- `.addraider` needs an actual `@mention`, not someone typing a display name and hoping.
- If Railway redeploys and edited links disappear, check the volume mount first.
- If the bot replies twice, you probably started two local Node processes again. Congratulations, you made an echo.
