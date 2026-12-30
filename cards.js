// AfterDark deck. Add a line under any level and category to grow it.
(() => {
const DECK = {
1: { // Sweet
Truth: `What did you first notice about me?
When did you realise you really liked me?
What small thing do I do that makes your day?
Which memory of us do you replay the most?
What song makes you think of us?
What were you nervous about on our first date?
When do you feel closest to me?
What is something you admire about me but rarely say?
What is your idea of a perfect lazy day together?
What nickname do you secretly love?
What do you hope we are doing a year from now?
When did I last make you feel really proud?`,
Dare: `Hold eye contact with your partner for 30 seconds without laughing.
Give your partner three honest compliments.
Kiss your partner on the forehead.
Hold hands until your next turn.
Give a 60-second shoulder rub.
Act out how you felt on our first date.
Slow dance together for one song.
Draw your partner in 30 seconds and present it proudly.
Hug for a full 20 seconds.
Tell the story of how we met as a movie trailer.
Feed your partner a small snack.
Take a silly selfie together.`,
Fantasy: `Describe your dream trip for just the two of us.
Picture our ideal home. What happens there on a Sunday morning?
We have one magical evening with no limits on money. Plan it.
If we met again as strangers, what would your opening line be? Try it.
Describe the most romantic surprise you could ever receive.
Invent a yearly tradition just for us.`,
Surprise: `Both name your favourite thing about the other at the same time.
Your partner picks a song. You serenade them with it.
Swap seats and imitate each other for one minute.
Plan your next date together right now.`
},
2: { // Flirty
Truth: `What outfit of mine do you find hardest to resist?
Where do you most like being kissed?
What is the most attractive thing I do without trying?
When did you last catch yourself checking me out?
What was going through your head at our first kiss?
Which of my features distracts you the most?
What kind of flirting works on you every time?
Have you ever had a daydream about me at an awkward moment?
What scent or sound of mine gets your attention?
What is one way you would like me to flirt with you more?
Morning, afternoon or night: when do you want me most?
What compliment makes you blush?`,
Dare: `Whisper something flirty in your partner's ear.
Kiss your partner's neck once, slowly.
Sit in your partner's lap until your next turn.
Give your best pickup line with a completely straight face.
Trace a word on your partner's back and let them guess it.
Kiss your partner as if it were the first time.
Bite your lip and hold your partner's gaze for 20 seconds.
Give a slow hand massage while keeping eye contact.
Lean in as if to kiss, then wait five seconds.
Send your partner a flirty text while sitting beside them.
Show your most seductive walk across the room.
Kiss three places above the shoulders.`,
Fantasy: `Describe a date that ends with us unable to keep our hands off each other.
Pretend we just met at a bar. Flirt for one minute.
What uniform or costume would you love to see me in?
Describe your dream kiss: where, when and how.
We are alone in a lift that stops. What do you do?
Pick a film-style romance scene for us to recreate.`,
Surprise: `Kiss for as long as your partner counts, up to 15 seconds.
Your partner chooses where you kiss them next.
Both point to your favourite spot on the other.
Trade one item of accessories or outer clothing for a round.`
},
3: { // Hot
Truth: `What gets you in the mood fastest?
Where on your body are you most sensitive?
What is your favourite intimate memory of us?
What do I do in bed that you want more of?
Do you prefer slow teasing or getting straight to it?
What have you been too shy to ask me for?
Where else in our home would you like to get intimate?
What would you like me to wear, or not wear, tonight?
When have you wanted me and had to wait?
What words or sounds drive you wild?
Do you like to lead, follow or switch?
What is the best way for me to start things?`,
Dare: `Make out for one full minute.
Remove one item of your partner's clothing, slowly.
Give a slow massage anywhere your partner chooses.
Kiss a line from your partner's ear to collarbone.
Do a 30-second lap dance.
Tease your partner with almost-kisses for 45 seconds.
Take off one item of your own clothing as seductively as you can.
Kiss your partner's stomach.
Run your fingertips up your partner's inner arm and thigh.
Whisper what you want to do later tonight.
Let your partner place your hands wherever they like.
Kiss your partner while they keep their hands behind their back.`,
Fantasy: `Describe a hotel night with me from the moment the door shuts.
Choose a role-play for us and say your opening line.
Tell me about a dream you had about us that left you flustered.
You have full control for ten minutes. What is your plan?
Describe the perfect slow morning in bed.
What fantasy would you like to try at least once, just us two?`,
Surprise: `Blindfold your partner and give three kisses in surprise places.
Your partner picks one item for you to remove.
Freeze: kiss until the next card feels impossible to wait for.
Swap control: your partner gives one instruction you may accept or skip.`
},
4: { // Wild
Truth: `What is the naughtiest thought you have had about me this week?
Which position makes you feel closest to me?
What is one toy or prop you are curious about?
What has been the most thrilling time we were intimate?
How do you feel about being restrained, or restraining me?
What dirty talk would you love to hear?
What turns you on that might surprise me?
What would make tonight unforgettable for you?
Would you rather watch me or be watched by me?
What is something new you want to try this month?
What makes you lose control?
What should I never stop doing once I start?`,
Dare: `Strip down to your underwear while your partner watches.
Give a two-minute full body massage with oil or lotion.
Kiss your partner's inner thighs, slowly.
Gently pin your partner's wrists and kiss them.
Show your partner exactly how you like to be touched.
Talk dirty to your partner for 30 seconds.
Lick or kiss something sweet off your partner's chest.
Tease your partner for one minute without letting them touch you.
Guide your partner's hand and show them the pace you like.
Use an ice cube or warm breath to trace your partner's body.
Grind slowly in your partner's lap for one song.
Remove one of your partner's items using only your teeth.`,
Fantasy: `Describe, step by step, how you would seduce me tonight.
We play strangers with one night together. Start the scene.
Pick who is in charge and name three commands you would give.
Describe the riskiest-feeling private spot at home and what happens there.
Narrate your favourite fantasy while your partner kisses your neck.
Design a game where the loser owes a very intimate favour.`,
Surprise: `Your partner gets 60 seconds to do as they like within your limits.
Both remove one item of clothing now.
Blindfold on: guess what part of your partner is touching you.
Pick a number from 1 to 10. Kiss that many places below the neck.`
},
5: { // Extreme
Truth: `What is your deepest fantasy that you have never told me?
What do you want me to do to you right now?
Where do you want my mouth first?
What is the most intense pleasure you have felt with me?
What would you like to try that feels a little forbidden?
How do you like to finish, and what gets you there?
Do you want it rough, tender or both tonight?
What would you beg me for?
What limit are you curious to explore, slowly and safely?
What do you picture when you think about me alone?
What should we do for round two?
What one command would you love to obey?`,
Dare: `Take off everything you are comfortable removing.
Use your mouth on your partner wherever they ask, for one minute.
Touch yourself while your partner watches, for as long as you like.
Let your partner tie your hands loosely and take charge for two minutes.
Pleasure your partner with your hands until the timer ends.
Get into your favourite position and hold it while kissing deeply.
Bring your partner close to the edge, then stop and draw.
Give your partner full control until your next turn.
Act out the fantasy your partner chooses from tonight's game.
Kiss your partner from neck to thighs without rushing.
Ask for exactly what you want, in the boldest words you have.
Put the cards down for five minutes and do what you both want most.`,
Fantasy: `Script your ultimate night with me and pick one part to do now.
One of you is the boss, one is eager to please. Play it for two minutes.
Recreate our hottest night, only bolder.
Describe what you would do if we had a whole weekend and no clothes.
You are giving a private show. Set the scene and begin.
Combine one fantasy from each of you into a single scene.`,
Surprise: `Winner of a quick thumb war chooses what happens next.
Your partner names a body part. Devote one minute to it.
Swap roles: whoever was leading now surrenders.
Final round: each name one wish. Grant both if you both say yes.`
}
};
window.CATS = ["Truth", "Dare", "Fantasy", "Surprise", "Together"];
window.CARDS = Object.entries(DECK).flatMap(([l, cats]) =>
  Object.entries(cats).flatMap(([c, block]) =>
    block.split("\n").map(t => ({ l: Number(l), c, t: t.trim() }))));
const MORE = {
 "1": {
  "Together": [
   "Both close your eyes and share one slow, soft kiss.",
   "Cuddle in your favourite position until the next draw.",
   "Both say your favourite memory of this month at once.",
   "Breathe in sync, foreheads touching, for 30 seconds."
  ]
 },
 "2": {
  "Together": [
   "Kiss without using your hands for 20 seconds.",
   "Dance as close as you can for one song.",
   "Both whisper what you want to do later.",
   "Trade neck kisses, taking turns, getting slower each time."
  ]
 },
 "3": {
  "Together": [
   "Undress each other by one item each, without rushing.",
   "Make out while neither of you may use your hands.",
   "Trade two-minute massages wearing as little as you like.",
   "Both show where you want to be touched, then do it."
  ],
  "Dare": [
   "Straddle your partner and kiss them until they ask for more.",
   "Kiss everywhere your partner's clothes end."
  ],
  "Truth": [
   "What did I do last time that you still think about?"
  ]
 },
 "4": {
  "Together": [
   "Undress each other completely, if you both want to.",
   "Grind slowly together for one song without going further.",
   "Take a steamy shower, or act out how it would go.",
   "Touch each other while keeping eye contact. No kissing yet."
  ],
  "Dare": [
   "Tease your partner with your mouth everywhere except where they want it most.",
   "Blindfold your partner and take your time with their whole body."
  ],
  "Truth": [
   "What do you want me to do until you can't stay quiet?"
  ]
 },
 "5": {
  "Together": [
   "Pleasure each other at the same time for as long as you like.",
   "Try a position neither of you has tried before.",
   "Bring each other close, stop, breathe, then start again.",
   "No more waiting: take each other to bed and finish the game there."
  ],
  "Dare": [
   "Use your mouth between your partner's legs until they say switch.",
   "Ride or thrust slowly while your partner sets the pace with words.",
   "Make your partner beg before you give them what they want."
  ],
  "Truth": [
   "Describe exactly how you want to climax tonight."
  ],
  "Surprise": [
   "Your partner chooses the place, the position and the pace. Accept or swap."
  ]
 }
};
for (const [l, cats] of Object.entries(MORE))
  for (const [c, list] of Object.entries(cats))
    window.CARDS.push(...list.map(t => ({ l: Number(l), c, t })));
})();
