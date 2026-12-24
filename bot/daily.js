// Scheduled daily posts ("question of the day") for the Single Besties chat.
// Written in Montana's group-chat voice — casual, warm, like texting the girls.
// Multiple weeks rotate so nothing repeats for a while. Add more weeks to the
// WEEKS array over time and the rotation grows automatically.

// WEEKS[0] covers the week of the anchor Monday below; WEEKS[1] the next week;
// then it cycles back. Each week is keyed by lowercase weekday name.
const WEEKS = [
  // ---- week A ----
  {
    monday: `happy monday besties 🍒
recap time... how was everyone's weekend? give me a highlight or a mess, we don't discriminate.
and be honest: what's the one thing you actually wanna get to this week?`,
    tuesday: `tuesday and i'm nosy again ☕️👀
we're doing icks today.
what's a dating ick that's SO specific but ends it on the spot for you?
i'll go first in the replies`,
    wednesday: `happy hump day 🍒
rich auntie energy isn't about the money... it's about the standards.
midweek reminder: you're allowed to have a standard and hold it, even when it's inconvenient.
what's a boundary or standard you're proud of holding lately?`,
    thursday: `thursday, keeping it light 💅
comfort content check.
what's the show, movie, or song you put on when you need to feel like yourself again?`,
    friday: `it's friday!! 🥂
give me a win from this week, big or tiny (got out of bed on a hard day counts).
what's everyone getting into this weekend?`,
    saturday: `saturday 🤍
no agenda today, just checking in.
what's your perfect low-key saturday... coffee, a walk, a show, absolutely nothing?`,
    sunday: `sunday reset 🧺
we're closing out the week gently.
one thing you're proud of from this week, and one thing you're looking forward to next?`,
  },

  // ---- week B ----
  {
    monday: `morning besties ☀️
monday check-in: on a scale of "i got this" to "who signed me up for today"... where are we?
give me your monday mood in one word (or a gif)`,
    tuesday: `tuesday and i'm nosy ☕️👀
green flags edition.
what's a green flag that makes you go "oh thank god, a normal one"?`,
    wednesday: `happy hump day 🍒
you'd never talk to your bestie the way you talk to yourself sometimes.
what's one kind thing you can say to yourself today? say it here, we'll co-sign it`,
    thursday: `thursday, keeping it light 💅
you're hosting the group's next girls night.
what's the theme, the drink, and the dress code?`,
    friday: `it's friday!! 🥂
brag a little... what's something that went right this week?
and what's the weekend plan (or beautifully, no plan)?`,
    saturday: `saturday soft life 🤍
what are we doing to actually rest today? (doomscrolling doesn't count, sorry)`,
    sunday: `sunday reset 🧺
sunday scaries or sunday peace... which are we today?
and one little thing you're doing to set up next week?`,
  },

  // ---- week C ----
  {
    monday: `happy monday besties 🍒
pick a word for your week. just one.
what's your one-word intention for the next 7 days?`,
    tuesday: `tuesday, storytime ☕️👀
best OR worst first date you've ever been on. we need details.`,
    wednesday: `happy hump day 🍒
you're not the same person you were a year ago, thank god.
what's something you used to tolerate that you'd never accept now?`,
    thursday: `thursday 💅
gas each other up day.
reply with something you're low-key proud of and we'll hype you in the replies. no win too small.`,
    friday: `it's friday!! 🥂
what made you laugh this week?
and what's the plan (or the beautiful lack of one) this weekend?`,
    saturday: `saturday 🤍
what's a small thing that made this week feel a little softer?`,
    sunday: `sunday reset 🧺
brain dump: what's one thing you're taking OFF your plate this week?`,
  },

  // ---- week D ----
  {
    monday: `morning besties ☀️
monday but make it gentle. what's the first nice thing you're doing for yourself today, even if it's just coffee in peace?`,
    tuesday: `tuesday and we're being a little delulu ☕️👀
manifest it: describe your dream "boringly healthy" relationship in one sentence. speak it into existence.`,
    wednesday: `happy hump day 🍒
"no" is a full sentence.
what's something you said no to recently that you're proud of?`,
    thursday: `thursday 💅
put the group onto something you're obsessed with right now. book, show, product, snack, anything. we're taking notes.`,
    friday: `it's friday!! 🥂
finish the sentence: this week i'm proud that i ______.
and what's the weekend looking like?`,
    saturday: `saturday soft life 🤍
permission granted to do nothing productive today. what's your ideal do-nothing saturday?`,
    sunday: `sunday reset 🧺
gratitude check: name one person or thing that made this week better.`,
  },
];

// The Monday that WEEKS[0] starts on. Rotation advances every Monday.
const ANCHOR_UTC = Date.UTC(2026, 6, 13); // 2026-07-13 (a Monday)

// Exact-date overrides: approved one-off questions pinned to a specific date.
// These take precedence over the weekly rotation for that day. Body only —
// the scheduler appends the @everyone mention automatically.
const OVERRIDES = {
  "2026-08-26": `happy hump day 🍒
we talk about green flags in dating but not friendship...
what's a green flag you look for in a FRIEND now?`,
  "2026-08-27": `thursday, just for fun 💅
what's a weirdly specific thing that instantly makes you like someone?`,
  "2026-08-28": `it's friday 🥂
what's a win this week you're proud of but would never post on instagram?
the quiet ones count most.`,
  "2026-08-29": `saturday soft life 🤍
what's the comfort meal you make just for YOU... the one that feels like a hug?`,
  "2026-08-30": `sunday check-in 🧺
what's been draining your energy lately... and what's been refilling it?`,
  "2026-08-31": `happy monday besties 🍒
can you believe it's the last day of august...
what's a favorite summer memory or moment you're really happy you had?`,
  "2026-09-01": `new month, new page 🍒 (how is it september?!)
what's one thing you want to do JUST for you this month?`,
  "2026-09-02": `hump day 🤍
a solo thing you did recently that you were nervous about but SO glad you did?`,
  "2026-09-03": `thursday, unpopular opinions 👀
give us your most controversial (but harmless) take — dating, life, whatever. we're listening.`,
  "2026-09-04": `it's friday 🥂
biggest small joy of your week? (the coffee, the text, the perfect parking spot)`,
  "2026-09-05": `saturday daydream ✈️
if you could teleport anywhere just for the weekend, where are you going... and who (if anyone) are you bringing?`,
  "2026-09-06": `sunday reset 🍂
we're easing into fall... what are you ready to leave behind this season?`,
  "2026-09-07": `happy labor day besties 🇺🇸🍒
for the girls in the states: it's a day OFF, so no productivity guilt allowed.
what are you doing with your long weekend... bbq, beach, a nap that goes way too long, or absolutely nothing?
and one honest one: when's the last time you actually took a real break from work? be for real.`,

  // ---- approved batch: 10/7 → 10/18 (format changes every day) ----
  "2026-10-07": `camera roll wednesday 📸
send the last photo in your camera roll. no explaining, no deleting first. we'll ask questions.`,
  "2026-10-08": `this or that thursday 👀
cozy night in or spontaneous night out. iced coffee or hot. text back fast or let it sit.
answer all three, defend one.`,
  "2026-10-09": `gif only friday 🎬
describe your week in one gif. words not allowed.`,
  "2026-10-10": `show me saturday 🤍
your saturday view right now. bed, couch, coffee shop, car, wherever. pic 👀`,
  "2026-10-11": `rate it sunday 🧺
rate your week 1 to 10 and give us the one thing that made it that number.`,
  "2026-10-12": `two truths and a lie monday 🍒
post yours, then guess someone else's in the replies.`,
  "2026-10-13": `unpopular opinion tuesday 🍝
food edition. the take you'd get kicked out of a group chat for.`,
  "2026-10-14": `voice memo wednesday 🎙️
10-second voice note saying hi. we never hear each other's voices and it's weird. do it.`,
  "2026-10-15": `dream dinner party thursday 🍽️
3 guests, dead or alive, famous or not. who's coming and what are you cooking?`,
  "2026-10-16": `screenshot friday 📱
your most-used emoji (go to your keyboard, it's right there). what does it say about you?`,
  "2026-10-17": `teleport saturday ✈️
you get one free flight today, leaving in two hours. where are you going and what's the first thing you do?`,
  "2026-10-18": `would you rather sunday 🤔
know how every relationship ends before it starts, or never know but get an extra year of life? explain yourself.`,

  // ---- approved batch: 10/28 → 11/17 (just fun, nothing about dating) ----
  "2026-10-28": `hump day check-in 🐪
describe your week so far in exactly 3 emojis. no words. we'll decode.`,
  "2026-10-29": `hot take thursday 🍬
halloween candy edition. the candy that's overrated and the one that deserves more respect.`,
  "2026-10-30": `costume vote friday 🎃
post your costume (or the one you wish you'd done). most reactions wins bragging rights.`,
  "2026-10-31": `spooky or cozy 👻
halloween night plan, pick one. horror movie or candy and a blanket. no in-between.`,
  "2026-11-01": `one word sunday 🍂
describe october in one word. no explaining.`,
  "2026-11-02": `hidden talent monday ✨
something you're weirdly good at that never comes up. the more random the better.`,
  "2026-11-03": `hot take tuesday 🥞
breakfast edition. the breakfast food you'd ban and the one you'd defend in court.`,
  "2026-11-04": `core memory wednesday 📼
a snack, show, or game from being a kid that still lives in your brain rent free.`,
  "2026-11-05": `last song played thursday 🎧
screenshot it, no shuffling first. we'll judge gently.`,
  "2026-11-06": `million dollar friday 💸
you get $1 million but you have to spend it in 24 hours and can't invest it. go.`,
  "2026-11-07": `snack rating saturday 🍿
your current favorite snack, rated 1 to 10, and where you get it.`,
  "2026-11-08": `irrational fear sunday 😳
the thing that scares you that makes absolutely no sense. mine's in the replies.`,
  "2026-11-09": `wallpaper monday 📱
screenshot your lock screen. it says more about you than you think.`,
  "2026-11-10": `worst advice tuesday 🙃
the worst advice you've ever gotten, and whether you took it.`,
  "2026-11-11": `would you rather wednesday ⏰
always be 10 minutes late, or always be 20 minutes early. explain.`,
  "2026-11-12": `hype a bestie thursday 📣
reply to someone else's answer from any day this week and gas them up.`,
  "2026-11-13": `useless superpower friday 🦸‍♀️
one superpower, but it has to be useless. mine's folding a fitted sheet perfectly.`,
  "2026-11-14": `morning routine saturday ☀️
first three things you do when you wake up. honest answers, no "meditate."`,
  "2026-11-15": `currently obsessed sunday 🔁
one thing you can't stop thinking about this week. song, show, recipe, anything.`,
  "2026-11-16": `unpopular opinion monday 🎄
holiday edition. the thing about the holidays you secretly don't like.`,
  "2026-11-17": `thankful but petty tuesday 🦃
one thing you're thankful for this month, and one tiny thing you're grateful is over.`,

  // ---- approved batch: 11/26 → 12/20 (thanksgiving + into december, just fun) ----
  "2026-11-26": `thanksgiving gratitude 🦃
one thing you're grateful for this year that you'd never say in a toast. the petty, specific, real one.`,
  "2026-11-27": `best bite friday 🍽️
best thing you ate yesterday. rate it, name the chef.`,
  "2026-11-28": `recovery mode saturday 🛋️
post-holiday recharge plan. couch, walk, nap, or "i'm still at my family's house help."`,
  "2026-11-29": `one word sunday 🍂
describe november in one word. no explaining.`,
  "2026-11-30": `december bucket list monday 🎄
one thing you want to do this month that has nothing to do with gifts.`,
  "2026-12-01": `hot take tuesday 🎶
holiday music edition. the song that's overrated and the one that deserves more respect.`,
  "2026-12-02": `screenshot wednesday 🌨️
your weather app right now. where are you and how bad is it.`,
  "2026-12-03": `tiny luxury thursday ✨
the small thing you buy yourself in december, no justification needed.`,
  "2026-12-04": `show me friday 🕯️
your coziest spot today. pic.`,
  "2026-12-05": `would you rather saturday ❄️
snow for all of december or 70 degrees for all of december. defend it.`,
  "2026-12-06": `first concert sunday 🎤
the first concert you ever went to. no shame, we all have one.`,
  "2026-12-07": `gift you still think about monday 🎁
best gift you've ever received, big or tiny.`,
  "2026-12-08": `emoji check-in tuesday 🫶
your december so far in 3 emojis. we'll decode.`,
  "2026-12-09": `this or that wednesday 🍪
cookies or pie. lights or candles. early gifts or christmas morning. answer all three.`,
  "2026-12-10": `hype a bestie thursday 📣
reply to someone's answer from this week and gas them up.`,
  "2026-12-11": `playlist friday 🎧
one song for the group december playlist. reply to someone's with yours.`,
  "2026-12-12": `irrational holiday opinion saturday 🙃
the thing you do every december that makes no sense and you'll never stop.`,
  "2026-12-13": `2026 in a photo sunday 📸
one picture from this year that sums it up. no explanation required.`,
  "2026-12-14": `worst purchase monday 💸
the thing you bought this year that you regret the most. we've all got one.`,
  "2026-12-15": `last song played tuesday 🎵
screenshot it, no shuffling first.`,
  "2026-12-16": `unpopular opinion wednesday 🎀
gift-giving edition. the holiday tradition you'd cancel if you were in charge.`,
  "2026-12-17": `brag thursday 👏
one thing you did this year that nobody clapped for. we're clapping now.`,
  "2026-12-18": `teleport friday ✈️
one free flight, leaving tonight, for the holidays. where?`,
  "2026-12-19": `would you rather saturday 🎁
know what every gift is before you open it, or get one fewer gift but every one's a surprise.`,
  "2026-12-20": `currently obsessed sunday 🔁
one thing you can't stop thinking about this week. song, show, recipe, anything.`,

  // ---- 12/24 → 1/17 (holidays into the new year, nothing about dating) ----
  "2026-12-24": `christmas eve check-in 🎄
where are you right now and what are you wearing? matching pajamas, airport sweats, full glam for nobody. pics encouraged.`,
  "2026-12-25": `merry christmas besties 🎁
show us your day. the tree, the plate, the couch you're not leaving.
solo or not celebrating? we want to see yours too.`,
  "2026-12-26": `leftovers report 🍪
what are you eating today, and is it a real meal or just cookies?`,
  "2026-12-27": `that weird week between christmas and new year's 🫠
what's the laziest thing you've done so far?`,
  "2026-12-28": `best thing you watched this year? 📺
you only get one.`,
  "2026-12-29": `the 2026 bestie awards 🏆
give yourself one and make up the category.`,
  "2026-12-30": `ins and outs 📝
one thing that's in for 2027, one thing that's out.`,
  "2026-12-31": `sequins or asleep by 10? 🥂
tell us the plan and drop your last selfie of 2026.`,
  "2027-01-01": `happy new year besties ✨
post your first photo of 2027. blurry counts.`,
  "2027-01-02": `2027 predictions 🔮
what's one silly thing that will definitely happen to you this year?`,
  "2027-01-03": `anti-resolutions 🙅‍♀️
what are you absolutely not fixing about yourself this year?`,
  "2027-01-04": `back to reality 💻
your first monday of the year in one gif.`,
  "2027-01-05": `what's the last thing you googled? 🔍
no editing, no context.`,
  "2027-01-06": `this or that ❄️
soup or chili. bath or shower. heated blanket or fuzzy socks.
defend one.`,
  "2027-01-07": `best thing you own that cost under $20? 💸
link it if you've got it.`,
  "2027-01-08": `finish the lyric 🎤
drop a line from a song. the next bestie finishes it and drops a new one.`,
  "2027-01-09": `pet tax 🐾
send a pic. no pet? your plant, or a pet you'd steal.`,
  "2027-01-10": `what's the chore you keep avoiding? 🧺
do it today and come back with proof.`,
  "2027-01-11": `would you rather ✈️
free flights for life or free groceries for life?`,
  "2027-01-12": `hot take tuesday 🥶
january: underrated or should be illegal?`,
  "2027-01-13": `five word story 📖
your year so far in exactly 5 words.`,
  "2027-01-14": `put us on 🎧
one book, show, or podcast to start this weekend. reply if you've tried someone's pick.`,
  "2027-01-15": `kid logic friday 😂
what's something you believed for way too long as a kid?`,
  "2027-01-16": `local tour guide 📍
what's one spot near you that every bestie should visit?`,
  "2027-01-17": `2027 needs a theme song 🎶
what's yours?`,
};

// Current weekday / time / date in a timezone (DST-safe via Intl).
export function tzNow(tz) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const m = {};
  for (const p of parts) m[p.type] = p.value;
  const hour = m.hour === "24" ? "00" : m.hour; // some envs emit "24" at midnight
  return {
    weekday: m.weekday.toLowerCase(),
    time: `${hour}:${m.minute}`,
    date: `${m.year}-${m.month}-${m.day}`,
  };
}

// Which week's content applies to a YYYY-MM-DD date (advances each Monday).
export function weekIndexForDate(dateStr) {
  const [y, mo, d] = dateStr.split("-").map(Number);
  const days = Math.floor((Date.UTC(y, mo - 1, d) - ANCHOR_UTC) / 86_400_000);
  const n = WEEKS.length;
  return ((Math.floor(days / 7) % n) + n) % n;
}

// Today's message text (or null) for a timezone. Pinned date overrides win;
// otherwise fall back to the weekly rotation.
export function todaysMessage(tz) {
  const { weekday, date } = tzNow(tz);
  if (OVERRIDES[date]) return OVERRIDES[date];
  return WEEKS[weekIndexForDate(date)][weekday] || null;
}

// Post today's message to a channel, optionally ending with a mention
// (e.g. "@everyone") so members get notified.
export async function postDay(client, channelId, tz, mention = "") {
  const text = todaysMessage(tz);
  if (!text) return null;
  const channel = await client.channels.fetch(channelId);
  const content = mention ? `${text}\n\n${mention}` : text;
  return channel.send({ content, allowedMentions: { parse: ["everyone", "roles"] } });
}

// Fire today's post once per day at cfg.dailyTime in cfg.dailyTz. No persistence
// needed: we only post during the target minute and guard with an in-memory
// "already posted this date" flag, so restarts don't double-post.
export function startDailyScheduler(client, cfg) {
  const channelId = cfg.dailyChannelId || cfg.channelId;
  if (!channelId) {
    console.error("   ⚠️ No daily channel set (DISCORD_DAILY_CHANNEL_ID / DISCORD_CHANNEL_ID) — daily posts off.");
    return;
  }
  const target = cfg.dailyTime; // "HH:MM", 24h
  console.log(`   🗓️  Daily posts: every day at ${target} ${cfg.dailyTz} → channel ${channelId}`);

  let lastPostedDate = null;
  const tick = async () => {
    const { time, date } = tzNow(cfg.dailyTz);
    if (time === target && todaysMessage(cfg.dailyTz) && lastPostedDate !== date) {
      lastPostedDate = date;
      try {
        await postDay(client, channelId, cfg.dailyTz, cfg.dailyMention);
        console.log(`   ✅ Posted today's question of the day`);
      } catch (err) {
        console.error(`   ⚠️ Daily post failed: ${err.message}`);
      }
    }
  };
  setInterval(tick, 30_000); // check twice a minute so we never miss the window
  tick();
}
