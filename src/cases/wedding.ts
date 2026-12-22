import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'group',
    name: 'Wedding Committee',
    sub: '9 people',
    group: true,
    color: '#A8506B',
    messages: [
      { id: 'g1', from: 'Patricia (mother-in-law)', text: 'I shut down the registry. It’s $500 cash in a card. Anyone who shows up with a toaster gets turned away.', time: 'Mon 10:05' },
      { id: 'g2', from: 'Patricia (mother-in-law)', text: 'I counted. Twenty guests, twenty cards, $500 each. That’s $10,000. It’s in my notebook.', time: '20:52' },
      { id: 'g3', from: 'Tony (videographer)', text: 'Got the whole reception on video. Freddy took the card bag into his booth, but it’s too dark in there to film.', time: '21:02' },
      { id: 'g7', from: 'Tony (videographer)', text: 'They just carried something swan-shaped in through the loading dock. Is that the ice sculpture?', time: '21:36' },
      { id: 'g8', from: 'me', text: 'Yes. Ice sculpture. Nobody touch it, it’ll melt.', time: '21:37' },
      { id: 'g4', from: 'me', text: 'The bag is safe. Vince has it. Go dance.', time: '21:40' },
      { id: 'g5', from: 'Patricia (mother-in-law)', text: 'I searched Vince. No bag, three slices of cake. I called the police.', time: '22:01' },
      { id: 'g6', from: 'DJ Freddy', text: 'Somebody tell me when the police get here. I’ll play them in.', time: '22:03' },
    ],
  },
  {
    id: 'vince',
    name: 'Vince (best man)',
    sub: 'next to the cake',
    color: '#C46A3B',
    messages: [
      { id: 'v1', from: 'Vince (best man)', text: 'Will the swan fit through the bridal suite door? The dress barely did.', time: '21:20' },
      { id: 'v2', from: 'me', text: 'Don’t tell anyone. I took the wedding cash and bought the swan.', time: '21:22' },
      { id: 'v3', from: 'Vince (best man)', text: 'My lips are sealed. With frosting.', time: '21:23' },
      { id: 'v4', from: 'Vince (best man)', text: 'You told the group I have the bag. I don’t have a bag. I have cake.', time: '21:45' },
      { id: 'v5', from: 'Vince (best man)', text: 'I get the first turn at the lake tomorrow. Don’t forget.', time: '21:50' },
      { id: 'v6', from: 'Vince (best man)', text: 'Your mother-in-law is searching me. If she finds the cake, I’m giving you up.', time: '21:58' },
    ],
  },
  {
    id: 'ned',
    name: 'Ned (works at a bank)',
    sub: 'at table 9',
    color: '#8A6A2A',
    messages: [
      { id: 'd1', from: 'Ned (works at a bank)', text: 'I went through the twenty cards you brought me. Twelve of them have chocolate coins inside.', time: '21:12' },
      { id: 'd2', from: 'me', text: 'What do you mean, chocolate?', time: '21:13' },
      { id: 'd3', from: 'Ned (works at a bank)', text: 'Milk chocolate. I ate a card’s worth. Sorry.', time: '21:13' },
      { id: 'd4', from: 'Ned (works at a bank)', text: 'The other eight are real. I kept the cash and sent $4,000 to your account. Enjoy the swan.', time: '21:18' },
      { id: 'd5', from: 'Ned (works at a bank)', text: 'Sarah got nine chocolate cards at her wedding last month. Same DJ.', time: '21:19' },
    ],
  },
  {
    id: 'dana',
    name: 'Dana',
    sub: 'in the conga line',
    color: '#5B6C8F',
    messages: [
      { id: 'e1', from: 'Dana', text: 'You said there’s a big surprise for the honeymoon. How big?', time: 'Thu 23:10' },
      { id: 'e2', from: 'me', text: 'Seats two. Has pedals. That’s all you’re getting.', time: 'Thu 23:11' },
      { id: 'e6', from: 'Dana', text: 'Pedals? When I was nine, I got all the way to the front of the line for the swan boats. Then the park closed.', time: 'Thu 23:12' },
      { id: 'e7', from: 'me', text: 'I’m not saying anything.', time: 'Thu 23:13' },
      { id: 'e3', from: 'Dana', text: 'Why can’t I get into the bridal suite? I’m the bride.', time: '21:55' },
      { id: 'e4', from: 'me', text: 'My shoes are killing me, honey. Just resting.', time: '21:56' },
      { id: 'e5', from: 'Dana', text: 'The police are here. They’re in the conga line. The detective is really good.', time: '22:04' },
    ],
  },
  {
    id: 'freddy',
    name: 'DJ Freddy',
    sub: 'mic is on',
    color: '#7C2F3B',
    messages: [
      { id: 'f1', from: 'DJ Freddy', text: 'Let me keep the card bag in my booth, big guy. You just dance. I do it at all my weddings.', time: 'Tue 14:10' },
      { id: 'f2', from: 'me', text: 'That’s so thoughtful, Freddy.', time: 'Tue 14:12' },
      { id: 'f3', from: 'DJ Freddy', text: 'Bag’s in my booth, safe and sound. Back in ten.', time: '20:58' },
      { id: 'f4', from: 'DJ Freddy', text: 'Bag’s on your table. Don’t open the cards tonight. It’s bad luck.', time: '21:08' },
      { id: 'f5', from: 'DJ Freddy', text: 'If anything’s missing, don’t look at me. I don’t know a thing about chocolate.', time: '22:02' },
      { id: 'f6', from: 'DJ Freddy', text: 'I never saw a swan. You never saw my booth. Deal?', time: '22:03' },
      { id: 'f7', from: 'me', text: 'Deal.', time: '22:03' },
    ],
  },
  {
    id: 'swan',
    name: 'SWAN EMPORIUM',
    sub: 'business account',
    color: '#3F55E0',
    messages: [
      { id: 'k1', from: 'SWAN EMPORIUM', text: 'Dear OWEN ADLER, your White Swan pedal boat ($4,000) has been delivered to the bridal suite. Happy paddling.', time: '21:35' },
      { id: 'k2', from: 'SWAN EMPORIUM', text: 'Please do not pull the swan by the neck. Everyone pulls it by the neck.', time: '21:36' },
      { id: 'k3', from: 'SWAN EMPORIUM', text: 'Rate your delivery! Signed for by: VINCE. Driver’s note: his mouth was full.', time: '21:37' },
    ],
  },
  {
    id: 'hotel',
    name: 'Lakeview Inn',
    sub: 'front desk',
    color: '#4F6F8F',
    messages: [
      { id: 'o1', from: 'Lakeview Inn', text: 'Dear OWEN ADLER, your honeymoon suite is confirmed. 2 adults, 1 swan.', time: 'Fri 11:20' },
      { id: 'o2', from: 'me', text: 'Can we put the swan in the pool?', time: 'Fri 11:24' },
      { id: 'o3', from: 'Lakeview Inn', text: 'We don’t allow animals in the pool.', time: 'Fri 11:31' },
      { id: 'o4', from: 'me', text: 'It’s not an animal. It’s a boat.', time: 'Fri 11:32' },
      { id: 'o5', from: 'Lakeview Inn', text: 'We don’t allow boats, either. Nobody ever asked before.', time: 'Fri 11:50' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_swan', title: 'Maiden voyage', detail: 'Tonight, 9:38 PM. Your caption: “My swan. Get your own.”' },
  { id: 'p_delivery', title: 'Loading dock', detail: 'Tonight, 9:34 PM. The tag on the swan says “Deliver to: Bride and Groom”.' },
  { id: 'p_chocolate', title: 'Inside the bag', detail: 'Tonight, 9:15 PM. An open wedding card. No cash, just gold coins. You peeled one. It’s chocolate.' },
  { id: 'p_notebook', title: 'Patricia’s notebook', detail: 'Tonight, 8:56 PM. “20 guests, 20 cards.” And below that: “8:55, Freddy took the bag.”' },
  { id: 'p_cake', title: 'The cake', detail: 'Tonight, 8:10 PM. Four tiers. Three on the side Vince walked past.' },
  { id: 'p_invoice', title: 'Invoice', detail: 'White Swan, seats two, $4,000. Name: Owen Adler.' },
];

const notes: Note[] = [
  { id: 'n_excuses', title: 'If they ask about the bag', body: '1. Vince has it (used)\n2. Dropped it in the conga line\n3. The florist took it\n4. What bag?\n5. Faint' },
  { id: 'n_plan', title: 'Plan to put the money back', body: 'Swan rides, $5 each.\n4 rides a weekend, 200 weekends.\nThe lake freezes in winter.\nCall it 8 years.' },
  { id: 'n_numbers', title: 'Doesn’t add up', body: 'Cards: 20\nCash: 8\nChocolate: 12\nI didn’t put the chocolate in there. If I ask anyone, I have to explain the swan.' },
  { id: 'n_toast', title: 'Groom’s toast', body: 'Dana,\nlife with you is like a calm lake.\n(Don’t say lake. They’ll ask about the swan.)' },
  { id: 'n_vows', title: 'Wedding vows', body: 'What’s yours is mine. What’s mine is yours.\nFor richer, for poorer.\n(Does this cover the card bag? Ask someone.)' },
];

const voices: Voice[] = [
  { id: 'v_vince', from: 'Vince (best man)', length: '0:12', text: '“I got on the swan and the neck squeaked! Don’t worry, I put a veil on it. From a distance it looks like somebody’s aunt.”' },
  { id: 'v_tony', from: 'Tony (videographer)', length: '0:11', text: '“Hey, there are two cases of chocolate coins in Freddy’s booth. He says they’re for the kids. Owen, isn’t this a no-kids wedding?”' },
  { id: 'v_mom', from: 'Mom', length: '0:09', text: '“Honey, keep an eye on that bag. Your father left ours in a cab. I’ve been bringing it up for thirty years.”' },
  { id: 'v_dana', from: 'Dana', length: '0:10', text: '“Owen, open the door. I’m not mad. If there’s something to be mad about, tell me now and I’ll be mad after the cake.”' },
];

const bank: BankRow[] = [
  { id: 'b1', date: 'Sep 16', title: 'Lakeside Marina', note: 'Boat slip, 1 year', amount: '−$150' },
  { id: 'b2', date: 'Sep 17', title: 'DJ FREDDY LLC', note: 'Memo: DJ deposit', amount: '−$500' },
  { id: 'b7', date: 'Sep 18', title: 'LAKEVIEW INN', note: 'Honeymoon suite, 2 nights', amount: '−$300' },
  { id: 'b3', date: 'Sep 18', title: 'Sal’s Barbershop', note: 'Groom special', amount: '−$60' },
  { id: 'b8', date: 'Sep 19', title: 'DJ FREDDY LLC', note: 'Memo: bag security', amount: '−$50' },
  { id: 'b4', date: 'Sep 19', title: 'NED WALSH', note: 'Memo: 8 cards', amount: '+$4,000' },
  { id: 'b5', date: 'Sep 19', title: 'SWAN EMPORIUM', note: 'Card payment', amount: '−$4,000' },
  { id: 'b6', date: 'Sep 19', title: 'SWAN EMPORIUM', note: 'Life vest, quantity 1', amount: '−$45' },
];

const live: Live[] = [
  {
    id: 'new_dana', thread: 'dana', from: 'Dana',
    text: 'The detective asked where you were. I said resting. Then something in there squeaked.',
    answers: [
      { id: 'new_dana_a', text: 'That was my other shoe.', reads: [
        { question: 'room', option: 'shoes', delta: -6, reply: 'You even explained the squeak to your wife. Other shoe. I was just in a conga line. I’ve heard shoes like that.', good: true },
        { question: 'room', option: 'door_stuck', delta: 13, reply: 'You told your wife it was the shoe. You’re telling me it was the door. Which one do we oil?' },
      ] },
      { id: 'new_dana_b', text: 'Don’t open the door. It’s a surprise.', reads: [
        { question: 'room', option: 'door_stuck', delta: 15, reply: 'You told your wife not to open the door, and then it got stuck. Obedient door.' },
        { question: 'room', option: 'shoes', delta: 11, reply: 'You told your wife it was a surprise. Sore feet aren’t much of a surprise.' },
        { question: 'hotel', option: 'both_of_us', delta: -7, reply: 'You told your wife it was a surprise. So the swan’s for both of you. Well, it is surprising.', good: true },
      ] },
    ],
  },
  {
    id: 'new_swan', thread: 'swan', from: 'SWAN EMPORIUM',
    text: 'Your swan qualifies for a FREE nameplate! What is your swan’s name?',
    answers: [
      { id: 'new_swan_a', text: 'Put “Dana.” It’s for the two of us.', reads: [
        { question: 'swan', option: 'sculpture', delta: 16, reply: 'You ordered a nameplate for an ice sculpture? By morning it’ll just be the nameplate.' },
        { question: 'hotel', option: 'both_of_us', delta: -8, reply: 'You had them put your wife’s name on it. That’s sweet. We’ll talk about the money separately.', good: true },
      ] },
      { id: 'new_swan_b', text: 'No idea. It was a gift.', reads: [
        { question: 'swan', option: 'vince', delta: -5, reply: 'You told the store it was a gift, too. You didn’t even know its name.', good: true },
        { question: 'swan', option: 'savings', delta: 16, reply: 'You told the store it was a gift. You’re telling me it was your savings. Your savings got you a gift?' },
      ] },
    ],
  },
  {
    id: 'new_freddy', thread: 'freddy', from: 'DJ Freddy',
    text: 'The detective sent up a request on a napkin. It says “key to the booth.”',
    reads: [
      { question: 'who', option: 'who_freddy', delta: -4, reply: 'That was my napkin. He didn’t send the key. He texted you.', good: true },
    ],
    answers: [
      { id: 'new_freddy_a', text: 'So give up the key. What’s in there?', reads: [
        { question: 'who', option: 'who_freddy', delta: -16, reply: 'You told him to give up the key. He turned the music up.', good: true },
      ] },
      { id: 'new_freddy_b', text: 'Stall. Play another slow one.', reads: [
        { question: 'last', option: 'not_first', delta: 10, reply: 'You say Freddy. You also told Freddy to stall. I slow-danced with the caterer because of you.' },
        { question: 'last', option: 'stand_by', delta: 7, reply: 'You wrote “stall.” So that slow song was for me.' },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  vince: { sent: 'If anyone asks, the swan is your wedding present to us.', replyFrom: 'Vince (best man)', reply: 'Deal. But then I’m taking the toaster back.' },
  group: { sent: 'Good news! I used the gift money to get us all a swan. Rides for everyone after the cake.', replyFrom: 'Patricia (mother-in-law)', reply: 'I’m going first. The heels stay on.' },
  ned: { sent: 'Ned, if the police ask, tell them exactly what you found in the cards.', replyFrom: 'Ned (works at a bank)', reply: 'Will do. I’ll tell them I ate some, too.' },
  dana: { sent: 'If the police ask, say I saved up for months to buy the swan.', replyFrom: 'Dana', reply: 'THE LADY IN THE VEIL IS A SWAN?' },
};

/** What the officer reads out when a kept item gives the player away. */
const evidence: CaseFile['evidence'] = {
  g1: { where: 'Wedding Committee', text: '“Anyone who shows up with a toaster gets turned away.” Patricia' },
  g3: { where: 'Wedding Committee', text: '“Freddy took the card bag into his booth.” Tony' },
  g5: { where: 'Wedding Committee', text: '“I searched Vince. No bag, three slices of cake.” Patricia' },
  v2: { where: 'Your message to Vince', text: '“I took the wedding cash and bought the swan.”' },
  v3: { where: 'Vince (best man)', text: '“My lips are sealed. With frosting.”' },
  v4: { where: 'Vince (best man)', text: '“I don’t have a bag. I have cake.”' },
  v5: { where: 'Vince (best man)', text: '“I get the first turn at the lake tomorrow.”' },
  d1: { where: 'Ned (works at a bank)', text: '“Twelve of them have chocolate coins inside.”' },
  d4: { where: 'Ned (works at a bank)', text: '“I kept the cash and sent $4,000 to your account.”' },
  d5: { where: 'Ned (works at a bank)', text: '“Sarah got nine chocolate cards at her wedding last month. Same DJ.”' },
  e2: { where: 'Your message to Dana', text: '“Seats two. Has pedals. That’s all you’re getting.”' },
  e3: { where: 'Dana', text: '“Why can’t I get into the bridal suite? I’m the bride.”' },
  e4: { where: 'Your message to Dana', text: '“My shoes are killing me, honey. Just resting.”' },
  f3: { where: 'DJ Freddy', text: '“Bag’s in my booth, safe and sound.”' },
  f5: { where: 'DJ Freddy', text: '“I don’t know a thing about chocolate.”' },
  k1: { where: 'SWAN EMPORIUM', text: '“Dear OWEN ADLER, your White Swan pedal boat ($4,000) has been delivered.”' },
  k2: { where: 'SWAN EMPORIUM', text: '“Please do not pull the swan by the neck.”' },
  p_swan: { where: 'Photos', text: '“My swan. Get your own.”' },
  p_delivery: { where: 'Photos', text: 'Tag on the swan: “Deliver to: Bride and Groom”' },
  p_chocolate: { where: 'Photos', text: 'A peeled gold coin. It’s chocolate' },
  p_notebook: { where: 'Patricia’s notebook', text: '“8:55, Freddy took the bag.”' },
  p_invoice: { where: 'Photos', text: 'Invoice. Name: Owen Adler' },
  n_excuses: { where: 'Notes', text: '“If they ask about the bag: 1. Vince has it (used) 2. Dropped it in the conga line”' },
  n_plan: { where: 'Notes', text: '“4 rides a weekend, 200 weekends.”' },
  n_numbers: { where: 'Notes', text: '“Cash: 8. Chocolate: 12. I didn’t put the chocolate in there.”' },
  v_vince: { where: 'Vince’s voice message', text: '“I got on the swan and the neck squeaked!”' },
  v_tony: { where: 'Tony’s voice message', text: '“There are two cases of chocolate coins in Freddy’s booth.”' },
  bank: { where: 'Bank', text: 'From Ned to you, from you to SWAN EMPORIUM: $4,000' },
  bank_marina: { where: 'Bank', text: 'September 16, Lakeside Marina: boat slip, 1 year' },
  g7: { where: 'Wedding Committee', text: '“Is that the ice sculpture?” Tony' },
  v1: { where: 'Vince (best man)', text: '“The dress barely did.”' },
  v6: { where: 'Vince (best man)', text: '“If she finds the cake, I’m giving you up.”' },
  e5: { where: 'Dana', text: '“The detective is really good.”' },
  e6: { where: 'Dana', text: '“I got all the way to the front of the line for the swan boats. Then the park closed.”' },
  f1: { where: 'DJ Freddy', text: '“I do it at all my weddings.”' },
  f4: { where: 'DJ Freddy', text: '“Don’t open the cards tonight. It’s bad luck.”' },
  f6: { where: 'DJ Freddy', text: '“I never saw a swan. You never saw my booth.”' },
  f7: { where: 'Your message to Freddy', text: '“Deal.”' },
  k3: { where: 'SWAN EMPORIUM', text: '“Signed for by: VINCE. His mouth was full.”' },
  o1: { where: 'Lakeview Inn', text: '“2 adults, 1 swan.”' },
  o4: { where: 'Your message to the Lakeview Inn', text: '“It’s not an animal. It’s a boat.”' },
  p_cake: { where: 'Photos', text: 'The cake. One tier short on Vince’s side' },
  n_toast: { where: 'Notes', text: '“Don’t say lake. They’ll ask about the swan.”' },
  n_vows: { where: 'Notes', text: '“Does this cover the card bag? Ask someone.”' },
  v_mom: { where: 'Your mom’s voice message', text: '“Your father left ours in a cab.”' },
  v_dana: { where: 'Dana’s voice message', text: '“Owen, open the door. I’m not mad.”' },
  bank_freddy: { where: 'Bank', text: 'September 19, DJ FREDDY LLC: bag security' },
  fav_vince: { where: 'Your message to Vince, just now', text: '“The swan is your wedding present to us.”' },
  fav_group: { where: 'Wedding Committee, just now', text: '“I used the gift money to get us all a swan.”' },
  fav_ned: { where: 'Your message to Ned, just now', text: '“Tell them exactly what you found in the cards.”' },
  fav_dana: { where: 'Your message to Dana, just now', text: '“Say I saved up for months to buy the swan.”' },
  new_dana: { where: 'Dana, just now', text: '“The detective asked where you were. I said resting. Then something in there squeaked.”' },
  new_dana_a: { where: 'Your message to Dana, just now', text: '“That was my other shoe.”' },
  new_dana_b: { where: 'Your message to Dana, just now', text: '“Don’t open the door. It’s a surprise.”' },
  new_swan: { where: 'SWAN EMPORIUM, just now', text: '“Your swan qualifies for a FREE nameplate! What is your swan’s name?”' },
  new_swan_a: { where: 'Your message to SWAN EMPORIUM, just now', text: '“Put ‘Dana.’ It’s for the two of us.”' },
  new_swan_b: { where: 'Your message to SWAN EMPORIUM, just now', text: '“No idea. It was a gift.”' },
  new_freddy: { where: 'DJ Freddy, just now', text: '“The detective sent up a request on a napkin. It says ‘key to the booth.’”' },
  new_freddy_a: { where: 'Your message to Freddy, just now', text: '“So give up the key. What’s in there?”' },
  new_freddy_b: { where: 'Your message to Freddy, just now', text: '“Stall. Play another slow one.”' },
};

/** Independent signs that Ferdi emptied the bag first. A witness seen being coached does not count. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'p_notebook'), has(p, 'v_tony'), flagged(t, 'exposed'), flagged(t, 'booth'), p.favor === 'ned' && !has(p, 'fav_ned')].filter(Boolean).length;

const confess: Option = {
  id: 'confession',
  text: 'I took it. I bought a swan with the wedding money.',
  judge: (p) =>
    has(p, 'n_plan')
      ? { delta: -20, reply: 'Your notes have a plan to pay it back. You even budgeted for the lake freezing.', evidence: 'n_plan', good: true, confess: true }
      : { delta: 0, reply: 'Twenty-two years on the force, and I’ve never had to write that sentence down.', confess: true },
};

const questions: Question[] = [
  {
    id: 'phone',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 27)
        return { text: 'Hold on, the room is still spinning... This phone looks like it came out of the box today. You deleted {n} things tonight. Why?', n, delta: 42 };
      if (threads[0].messages.some((m) => !has(p, m.id)))
        return { text: 'Hold on, the room is still spinning... You deleted messages from the wedding group. Patricia read them all to me in the conga line. What did you delete?', delta: 18 };
      if (n > 0) return { text: 'Hold on, the room is still spinning... “Recently deleted: {n}.” All from tonight, at your own wedding. What was it?', n };
      return { text: 'Hold on, the room is still spinning... You haven’t deleted anything. Either you’re very honest or that was a short conga line. Which is it?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'honest', text: 'I have nothing to hide.', judge: () => ({ delta: -5, reply: 'Then why was the door locked?' }) },
            { id: 'excitement', text: 'I’m the groom. With all the excitement, I didn’t think of it.', judge: () => ({ delta: 3, reply: 'Didn’t think of what?' }) },
          ]
        : [
            {
              id: 'storage',
              text: 'I was making room for wedding videos.',
              judge: () =>
                p.deleted.length >= 16
                  ? { delta: 10, reply: 'How long is this wedding?' }
                  : has(p, 'e5')
                    ? { delta: -5, reply: 'Your wife wrote that I’m really good. I’d like a copy of that video.', evidence: 'e5', good: true }
                    : { delta: 0, reply: 'Could be. The conga line alone is an hour.' },
            },
            {
              id: 'deleted_nothing',
              text: 'I didn’t delete anything.',
              judge: () => ({ delta: 18, reply: 'The number is right here on the screen, Owen.' }),
            },
            {
              id: 'surprise',
              text: 'It’s a honeymoon surprise for my wife. I deleted that.',
              judge: () =>
                has(p, 'e1') && has(p, 'e2')
                  ? { delta: -5, reply: 'You did promise your wife something with pedals. Fine, I won’t ask. Yet.', evidence: 'e2', good: true }
                  : { delta: 12, reply: 'You deleted your messages with your wife, too. A voice from behind the door: “What surprise?”' },
            },
          ],
  },
  {
    id: 'bag',
    ask: () => ({ text: 'Where’s the bag with the twenty cards?' }),
    options: (p) => [
      {
        id: 'best_man',
        text: 'My best man has it. Vince.',
        judge: () => {
          const claim = 'best_man';
          if (has(p, 'n_excuses')) return { delta: 28, reply: 'Vince... Number one on your list. And next to it, “used”.', evidence: 'n_excuses', claim };
          if (has(p, 'v4')) return { delta: 24, reply: 'Vince already told you what he has. It’s cake.', evidence: 'v4', claim };
          if (has(p, 'd1')) return { delta: 16, reply: 'If Vince has the bag, whose cards did Ned go through?', evidence: 'd1', claim };
          return { delta: 6, reply: 'Your mother-in-law searched him and found cake. I’ll be searching him, too. For the cake.', claim };
        },
      },
      {
        id: 'dropped',
        text: 'I dropped it in the conga line.',
        judge: () => {
          const claim = 'dropped';
          if (has(p, 'n_excuses')) return { delta: 28, reply: 'That’s number two on your list. Number three is the florist. Should I go get the florist?', evidence: 'n_excuses', claim };
          if (has(p, 'd1')) return { delta: 20, reply: 'So the bag you dropped got up and walked to Ned at table 9?', evidence: 'd1', claim };
          return { delta: 12, reply: 'I did five laps in that line, Owen. The only thing on the floor was a press-on nail.', claim };
        },
      },
      {
        id: 'short',
        text: 'There was never $10,000 in there. Eight cards had cash. Twelve had chocolate.',
        judge: () => {
          if (has(p, 'fav_ned')) return { delta: 8, reply: 'You just texted Ned about what to tell me. So you’re coaching the witness.', evidence: 'fav_ned' };
          if (has(p, 'p_chocolate')) return { delta: -10, reply: 'You took a picture, too. That’s chocolate, all right. So where are the eight with cash?', evidence: 'p_chocolate', good: true };
          if (has(p, 'n_numbers')) return { delta: 4, reply: 'You wrote that down but never told anyone. Why not?', evidence: 'n_numbers' };
          if (p.favor === 'ned') return { delta: -4, reply: 'Ned just told me the same thing. He had some of the evidence on his chin.', good: true };
          return { delta: 12, reply: 'Your mother-in-law counted twenty cards at $500 each. Do you have any chocolate to show me?' };
        },
      },
      confess,
    ],
  },
  {
    id: 'whose',
    ask: (p) =>
      has(p, 'fav_group')
        ? { text: 'You told the whole group you spent the gift money on a swan. Whose money was that?', evidence: 'fav_group', delta: 8 }
        : has(p, 'n_vows')
          ? { text: 'Under your wedding vows you wrote, “Does this cover the card bag?” Does it?', evidence: 'n_vows', delta: 5 }
          : { text: 'The money in that bag. Whose is it, exactly?' },
    options: (p) => [
      {
        id: 'ours',
        text: 'Ours. We’re married.',
        judge: () =>
          has(p, 'n_vows')
            ? { delta: -7, reply: 'What’s yours is mine, in front of twenty witnesses. I’m not a lawyer, but it’s a nice vow.', evidence: 'n_vows', good: true }
            : { delta: 5, reply: 'The other half of “ours” is outside that door. Did you ask her?' },
      },
      {
        id: 'holding_it',
        text: 'Doesn’t matter. I was just keeping it safe.',
        judge: () =>
          has(p, 'v_mom')
            ? { delta: -7, reply: 'Your father left his in a cab, and your mother is on year thirty of telling it. I’d be careful, too.', evidence: 'v_mom', good: true }
            : { delta: 7, reply: 'You did a great job. Nobody can find it.' },
      },
      {
        id: 'guests',
        text: 'The guests’. If anything’s missing, I’ll put it back.',
        judge: () =>
          has(p, 'n_plan')
            ? { delta: 18, reply: 'At $5 a ride, over eight years. I haven’t told you how much is missing yet.', evidence: 'n_plan' }
            : { delta: 3, reply: 'The guests would like it tonight. They’ve formed a line.' },
      },
    ],
  },
  {
    id: 'swan',
    ask: (p) =>
      has(p, 'k1')
        ? { text: 'There’s a large lady in the corner, wearing a veil. I said hello. Nothing. And your phone says a swan was delivered. Who is she?', evidence: 'k1', delta: 10 }
        : has(p, 'k2')
          ? { text: 'There’s a large lady in the corner, wearing a veil. Very long neck. And somebody texted you not to pull it. Who is she?', evidence: 'k2', delta: 8 }
          : { text: 'There’s a large lady in the corner, wearing a veil. I said hello. Nothing. Who is she?' },
    options: (p) => [
      {
        id: 'savings',
        text: 'That’s a swan. I bought it with my own savings.',
        judge: () => {
          const claim = 'savings';
          if (has(p, 'fav_dana')) return { delta: 28, reply: 'You texted your wife what to say.', evidence: 'fav_dana', claim };
          if (has(p, 'bank')) return { delta: 24, reply: 'Your savings came in from Ned tonight. Then they went out to the swan tonight.', evidence: 'bank', claim };
          if (has(p, 'd4')) return { delta: 22, reply: 'Are these the savings Ned sent you between dinner and dessert?', evidence: 'd4', claim };
          if (p.favor === 'dana') return { delta: -12, reply: 'Your wife just shouted “HE SAVED UP FOR MONTHS!” through the door. Then she said, “I thought it was somebody’s aunt.”', good: true, claim };
          if (has(p, 'e2')) return { delta: -8, reply: 'You texted your wife on Thursday. Seats two, has pedals. That’s before the wedding. It checks out.', evidence: 'e2', good: true, claim };
          return { delta: 8, reply: 'People save up for a house. Some save up for a car. Never mind, I’ve written it down.', claim };
        },
      },
      {
        id: 'vince',
        text: 'That’s a swan. It’s a wedding present from Vince.',
        judge: () => {
          const claim = 'vince';
          if (has(p, 'fav_vince')) return { delta: 28, reply: 'You told Vince to say that ten minutes ago.', evidence: 'fav_vince', claim };
          if (has(p, 'p_invoice')) return { delta: 24, reply: 'Then why is the invoice for Vince’s present made out to you?', evidence: 'p_invoice', claim };
          if (p.favor === 'vince') return { delta: -14, reply: 'I asked Vince. He said, “The swan’s from me,” and walked off with a toaster under his arm.', good: true, claim };
          return { delta: 14, reply: 'I asked Vince. He said, “I brought the toaster.” Your mother-in-law heard him.', claim };
        },
      },
      {
        id: 'shared',
        text: 'That’s a swan. It’s for everybody. We’re doing rides after the cake.',
        judge: () => {
          const claim = 'shared';
          if (has(p, 'p_swan')) return { delta: 22, reply: 'For everybody. And what’s this caption on the photo?', evidence: 'p_swan', claim };
          if (p.favor === 'group') return { delta: -16, reply: 'You did tell the group. That explains the woman outside in heels and a life vest.', evidence: has(p, 'fav_group') ? 'fav_group' : undefined, good: true, claim };
          if (has(p, 'p_delivery')) return { delta: -8, reply: 'The tag says “Bride and Groom”. So at least half of it is your wife’s. I can live with that.', evidence: 'p_delivery', good: true, claim };
          return { delta: 12, reply: 'Does everybody know about this?', claim };
        },
      },
      {
        id: 'sculpture',
        text: 'That’s an ice sculpture.',
        judge: () => {
          const claim = 'sculpture';
          if (has(p, 'k1')) return { delta: 20, reply: 'The delivery message says pedal boat. Did they carve the pedals, too?', evidence: 'k1', claim };
          if (has(p, 'g7')) return { delta: -8, reply: 'The videographer thought so, too. Nice work. Half an hour and not one drip.', evidence: 'g7', good: true, claim };
          return { delta: 13, reply: 'I shook its wing when I said hello. It’s plastic.', claim };
        },
      },
    ],
  },
  {
    id: 'room',
    ask: (p) => ({ text: 'Your bride couldn’t get into her own bridal suite. What were you doing behind a locked door in the middle of your wedding?', evidence: has(p, 'e3') ? 'e3' : undefined }),
    options: (p, t) => [
      {
        id: 'shoes',
        text: 'My shoes were killing me. I was resting.',
        judge: () => {
          if (has(p, 'v_vince')) return { delta: 20, reply: 'Do your shoes have a neck that squeaks?', evidence: 'v_vince' };
          if (has(p, 'e4')) return { delta: -4, reply: 'You told your wife the same thing. Mine hurt, too, ever since the conga line.', evidence: 'e4', good: true };
          return { delta: 5, reply: 'You’re wearing slippers.' };
        },
      },
      {
        id: 'tryout',
        text: 'I was sitting on the swan. When I was a kid, I never got a turn.',
        judge: () => {
          if (has(p, 'bank_marina')) return { delta: 12, reply: 'You rented a boat slip on Wednesday. That’s a very organized childhood dream.', evidence: 'bank_marina' };
          if (claimed(t, 'sculpture')) return { delta: 14, reply: 'You sat on an ice sculpture? In those pants?' };
          if (claimed(t, 'shared')) return { delta: 6, reply: 'I thought the rides started after the cake.' };
          return { delta: 0, reply: 'Neither did I. That stays out of the report.' };
        },
      },
      {
        id: 'mother_in_law',
        text: 'I was hiding from my mother-in-law.',
        judge: () =>
          has(p, 'g1')
            ? { delta: -8, reply: 'The one who turns people away over a toaster? I understand. I might stay in here a minute myself.', evidence: 'g1', good: true }
            : { delta: 8, reply: 'She was lovely to me. Why would anyone hide from her?' },
      },
      {
        id: 'door_stuck',
        text: 'The door was stuck.',
        judge: () => {
          if (has(p, 'e4')) return { delta: 12, reply: 'You told your wife it was your shoes. Which was it, the door or your feet?', evidence: 'e4' };
          if (has(p, 'v1')) return { delta: -5, reply: 'Vince says the dress barely fit. It’s a tight door. We’ll come back to the swan part.', evidence: 'v1', good: true };
          return { delta: 4, reply: 'Could be. There’s white paint on the frame. In the shape of a wing.' };
        },
      },
    ],
  },
  {
    id: 'hotel',
    ask: (p) =>
      has(p, 'o1')
        ? { text: 'Your hotel confirmed “2 adults, 1 swan.” What kind of honeymoon is this?', evidence: 'o1', delta: 7 }
        : { text: 'Where are you going on your honeymoon?' },
    options: (p, t) => [
      {
        id: 'both_of_us',
        text: 'The lake. The swan is for both of us.',
        judge: () => {
          if (has(p, 'p_swan')) return { delta: 18, reply: 'Your caption says “My swan. Get your own.” Does your wife have to get her own?', evidence: 'p_swan' };
          if (has(p, 'e6')) return { delta: -8, reply: 'She was nine, she was next in line, and the park closed. You remembered that.', evidence: 'e6', good: true, flag: 'together' };
          return { delta: 6, reply: 'Does she know that? It doesn’t sound like it from the hallway.' };
        },
      },
      {
        id: 'decided_before',
        text: 'I decided on the swan before the wedding.',
        judge: () => {
          if (claimed(t, 'vince')) return { delta: 14, reply: 'You decided on Vince’s surprise present?' };
          if (claimed(t, 'savings') && has(p, 'bank_marina')) return { delta: -6, reply: 'You rented the slip on Wednesday. The gifts came in on Saturday. That actually helps you.', evidence: 'bank_marina', good: true };
          if (claimed(t, 'savings')) return { delta: -2, reply: 'People who save up make plans. Got any proof? Never mind.' };
          return { delta: 8, reply: 'So you had the swan picked out. You were just missing the money.' };
        },
      },
      has(p, 'o1')
        ? {
            id: 'typo',
            text: 'It’s a typo.',
            judge: () =>
              has(p, 'o4')
                ? { delta: 14, reply: 'You corrected them yourself. “It’s not an animal. It’s a boat.”', evidence: 'o4' }
                : { delta: -4, reply: 'It happens. They once had me down for “2 adults, 1 horse”.', evidence: 'o1', good: true },
          }
        : {
            id: 'surprise',
            text: 'It’s a surprise. I can’t say.',
            judge: () => ({ delta: 2, reply: 'I’ve had a lot of surprises tonight. I’m not enjoying them.' }),
          },
    ],
  },
  {
    id: 'vince',
    ask: (p) => {
      if (has(p, 'v2')) return { text: 'Would you read me this line you wrote to Vince?', evidence: 'v2', delta: 48 };
      if (!has(p, 'v1') || !has(p, 'v3')) return { text: 'There’s a big gap in your chat with Vince. Where does your best man come into this?', delta: 3 };
      return { text: 'Vince wrote that his lips are sealed. With frosting. What’s he not telling me?', evidence: 'v3', delta: 8 };
    },
    options: (p, t) => [
      {
        id: 'joke',
        text: 'That’s how we joke around.',
        judge: () => (has(p, 'v2') ? { delta: 8, reply: 'Your mother-in-law isn’t laughing.' } : { delta: 0, reply: 'Best man humor. Every wedding gets one.' }),
      },
      {
        id: 'blame',
        text: 'Vince took the money. I was covering for him.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'bank')) return { delta: 18, reply: 'The money went through your account. Not Vince’s.', evidence: 'bank', flag };
          if (has(p, 'd4')) return { delta: 18, reply: 'Ned knows exactly who he sent the money to. You.', evidence: 'd4', flag };
          if (claimed(t, 'savings')) return { delta: 16, reply: 'A minute ago it was your savings. Make up your mind.', flag };
          if (has(p, 'v6')) return { delta: 14, reply: 'He wrote that he’d give you up if she found the cake. She found the cake. He’s been talking for ten minutes.', evidence: 'v6', flag };
          if (has(p, 'v_vince')) return { delta: -18, reply: 'He’s on the swan in this recording. Then he hid it under a veil. That’s what guilty people do.', evidence: 'v_vince', good: true, flag };
          if (has(p, 'k3')) return { delta: -13, reply: 'He signed for the swan, too. With his mouth full. That’s our man.', evidence: 'k3', good: true, flag };
          if (has(p, 'p_cake')) return { delta: -10, reply: 'There’s a tier missing in this cake photo. So he started small.', evidence: 'p_cake', good: true, flag };
          if (claimed(t, 'best_man')) return { delta: -12, reply: 'You’ve been saying Vince all along. It would explain the cake.', good: true, flag };
          return { delta: -6, reply: 'Which table is he at? The one closest to the cake?', flag };
        },
      },
      {
        id: 'lake',
        text: 'We’re going to the lake tomorrow, that’s all.',
        judge: () =>
          has(p, 'n_toast')
            ? { delta: 12, reply: 'Your toast has a note: “Don’t say lake. They’ll ask about the swan.” You said lake. I’m asking.', evidence: 'n_toast' }
            : has(p, 'v5')
              ? { delta: -4, reply: 'He’s already called the first turn. You’re taking your best man on your honeymoon. That’s not a crime.', evidence: 'v5', good: true }
              : { delta: 6, reply: 'I don’t see anything about a lake. Did you delete that, too?' },
      },
    ],
  },
  {
    id: 'chocolate',
    when: (p) => has(p, 'd1') || has(p, 'p_chocolate') || has(p, 'n_numbers'),
    ask: (p) => {
      if (has(p, 'd1')) return { text: 'Ned says twelve of your wedding cards were full of chocolate. Care to explain?', evidence: 'd1', delta: 4 };
      if (has(p, 'p_chocolate')) return { text: 'At your own wedding, you peeled a gold coin and took a picture of it. It’s chocolate. What is this?', evidence: 'p_chocolate', delta: 4 };
      return { text: 'Your notes have a chocolate count. Twelve. Who counts chocolate at his own wedding?', evidence: 'n_numbers', delta: 4 };
    },
    options: (p) => [
      {
        id: 'candy',
        text: 'Party favors.',
        judge: () =>
          has(p, 'd1')
            ? { delta: 12, reply: 'You had a banker count your party favors?', evidence: 'd1' }
            : { delta: -3, reply: 'I got almonds.', good: true },
      },
      {
        id: 'fake_bills',
        text: 'Somebody swapped most of the cash for chocolate.',
        judge: () => {
          const evidence = has(p, 'd1') ? 'd1' : has(p, 'p_chocolate') ? 'p_chocolate' : undefined;
          if (!evidence && has(p, 'f4')) return { delta: -2, reply: 'And Freddy told you not to open the cards tonight. Now why would a DJ care?', evidence: 'f4', good: true, flag: 'swap' };
          return evidence
            ? { delta: -8, reply: 'It looks that way. This isn’t only about you anymore.', evidence, good: true, flag: 'swap' }
            : { delta: 10, reply: 'Says a note. Written by you.' };
        },
      },
      {
        id: 'for_kids',
        text: 'They’re for the kids.',
        judge: () => ({ delta: 8, reply: 'The invitation says “adults only”. It’s underlined.' }),
      },
    ],
  },
  {
    id: 'who',
    when: (_, t) => flagged(t, 'swap'),
    ask: (p) => ({ text: 'Who had the bag before it got to you?', evidence: has(p, 'f3') ? 'f3' : has(p, 'g3') ? 'g3' : undefined }),
    options: (p) => [
      {
        id: 'who_vince',
        text: 'Vince.',
        judge: () => ({ delta: 10, reply: 'Vince wouldn’t put chocolate in a bag. He’d eat it out of one.' }),
      },
      {
        id: 'who_freddy',
        text: 'Freddy, the DJ.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 'f5')) return { delta: -14, reply: 'He says he doesn’t know a thing about chocolate. Nobody had mentioned chocolate.', evidence: 'f5', good: true, flag };
          if (has(p, 'd5')) return { delta: -12, reply: 'Different wedding, same chocolate, same DJ. The man is on tour.', evidence: 'd5', good: true, flag };
          if (has(p, 'f1')) return { delta: -9, reply: 'He asked for the bag on Tuesday. “At all my weddings,” he says. We’ll check all his weddings.', evidence: 'f1', good: true, flag };
          if (has(p, 'bank_freddy')) return { delta: -7, reply: 'You paid him for “bag security”. You got robbed, and you tipped.', evidence: 'bank_freddy', good: true, flag };
          return { delta: 10, reply: 'The man who announced me as “our surprise guest”? Do you have anything to show me?' };
        },
      },
      {
        id: 'who_patricia',
        text: 'My mother-in-law.',
        judge: () => ({ delta: 8, reply: 'A voice from behind the door: “I counted twenty!”' }),
      },
    ],
  },
  {
    id: 'deal',
    when: (p) => has(p, 'f6') || has(p, 'f7'),
    ask: (p) => {
      if (!has(p, 'f6')) return { text: 'You texted the DJ “Deal.” The message above it is gone. What was the deal?', evidence: 'f7', delta: 12 };
      if (has(p, 'f7')) return { text: 'Freddy wrote, “I never saw a swan. You never saw my booth.” You wrote, “Deal.” Tell me about this deal.', evidence: 'f7', delta: 12 };
      return { text: 'Freddy offered you a deal. You never answered. What’s in the booth?', evidence: 'f6', delta: 5 };
    },
    options: (p, t) => [
      {
        id: 'check_booth',
        text: 'Don’t look at me. Look in the booth.',
        judge: () => {
          if (has(p, 'f7')) return { delta: 8, reply: 'I will. You’re the one who promised not to.', evidence: 'f7' };
          if (!flagged(t, 'swap')) return { delta: 5, reply: 'What am I looking for? You haven’t given me a reason.' };
          return { delta: -9, reply: 'After the chocolate, I’m curious, too. I sent an officer. He’s in the conga line, but he’s headed that way.', evidence: 'f6', good: true, flag: 'booth' };
        },
      },
      {
        id: 'song',
        text: 'We were talking about the first dance.',
        judge: () =>
          has(p, 'f6')
            ? { delta: 9, reply: '“I never saw a swan.” I don’t know that one.', evidence: 'f6' }
            : { delta: -3, reply: 'I caught the end of it. Slow song. The conga line didn’t care.' },
      },
      {
        id: 'no_secret',
        text: 'The swan isn’t a secret. I’ve got nothing to hide.',
        judge: () =>
          claimed(t, 'shared') || claimed(t, 'sculpture')
            ? { delta: -5, reply: 'True, it’s right there in the corner. Freddy’s the one hiding something.', good: true }
            : { delta: 2, reply: 'It’s wearing a veil, Owen.' },
      },
    ],
  },
  {
    id: 'dana',
    ask: (p) =>
      has(p, 'v_dana')
        ? { text: 'Your wife left you a voice message. She’s not mad. She’s scheduled it for after the cake. Should I let her in?', evidence: 'v_dana' }
        : { text: 'Your wife is still out there. She’s sitting on the floor in her dress. Should I let her in?' },
    options: (p, t) => [
      {
        id: 'let_her_in',
        text: 'Let her in. She should see the swan.',
        judge: () => {
          if (flagged(t, 'together')) return { delta: -8, reply: 'She walked in and looked at the swan. She asked me if there was a line. I said no.', evidence: 'e6', good: true, flag: 'bride' };
          if (has(p, 'v_dana')) return { delta: -2, reply: 'She walked in, looked at the swan and checked her watch. “After the cake,” she said.', evidence: 'v_dana', good: true };
          return { delta: 9, reply: 'She walked in and said, “Whose aunt is that?” Then she saw the neck. Then she looked at you.' };
        },
      },
      {
        id: 'bad_luck',
        text: 'Don’t. It’s bad luck to see the bride before the wedding.',
        judge: () => ({ delta: 5, reply: 'You’re married, Owen. It’s been three hours.' }),
      },
      {
        id: 'veil',
        text: 'One second. Let me fix the veil.',
        judge: () =>
          has(p, 'v_vince')
            ? { delta: 10, reply: 'Vince puts it on, you straighten it. You two make a good team.', evidence: 'v_vince' }
            : { delta: 1, reply: 'Hers is fine. It’s your bow tie.' },
      },
    ],
  },
  {
    id: 'last',
    ask: () => ({ text: 'I’m asking one last time. There are twenty guests out there who gave $500 each. Who took the money?' }),
    options: (p, t) => [
      {
        id: 'stand_by',
        text: 'It’s just like I told you. I stand by my story.',
        judge: () => {
          const stories = new Set(t.claims.filter((c) => c !== 'best_man' && c !== 'dropped')).size;
          const loose = claimed(t, 'dropped') || (claimed(t, 'best_man') && !flagged(t, 'framed')) || (claimed(t, 'savings') && flagged(t, 'framed'));
          if (stories === 1 && !loose) return { delta: -6, reply: 'You’ve said the same thing from the start.', good: true };
          return { delta: 12, reply: 'Which one? That’s a lot of stories for one bag.' };
        },
      },
      {
        id: 'never_liked',
        text: 'My mother-in-law never liked me. That’s all this is.',
        judge: () =>
          has(p, 'g5')
            ? { delta: -9, reply: 'She did frisk your best man in the middle of the reception. I’d say you were next.', evidence: 'g5', good: true }
            : { delta: 12, reply: 'I don’t see anything like that. The woman saved you a slice of cake.' },
      },
      {
        id: 'not_first',
        text: 'I wasn’t the first one into that bag. Ask Freddy about the other $6,000.',
        judge: () => {
          const n = proofs(p, t);
          const evidence = has(p, 'v_tony') ? 'v_tony' : has(p, 'p_notebook') ? 'p_notebook' : undefined;
          if (n >= 3) return { delta: -30, reply: 'Put it all together and it leads to one place. The DJ booth.', evidence, good: true, flag: 'turned' };
          if (n === 2) return { delta: -6, reply: 'Two things point to that booth, but that’s not enough. I’ve written it down, though.', evidence, good: true };
          return { delta: 16, reply: 'That’s a big accusation with nothing behind it.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  got_away: {
    title: 'You got away with it',
    body: 'The conga line caught Detective Sloane again on her way out. It took two laps. Patricia wrote your name in her notebook, in red. But the swan is yours. Don’t pull it by the neck.',
  },
  best_man: {
    title: 'The best man took the blame',
    body: 'They arrested Vince at the cake table. They let him finish his fourth slice. “My lips are still sealed,” he said on the way out. You get his turn at the lake.',
  },
  shared: {
    title: 'The people’s swan',
    body: 'They put the swan in the fountain out front. Patricia took the first ride and hasn’t gotten off. You’re number twenty-one in line.',
  },
  freddy: {
    title: 'Give it up for the DJ',
    body: 'They found the missing $6,000 in Freddy’s booth. As the handcuffs went on, he leaned into the mic out of habit: “Matching bracelets, ladies and gentlemen!” Everybody clapped. Nobody asked about the swan.',
  },
  both: {
    title: 'Two thieves, one swan',
    body: 'You owned up to $4,000, Freddy to $6,000. Until it’s paid back, the two of you give the guests rides around the lake. You pedal. Freddy announces the ducks.',
  },
  honeymoon: {
    title: 'The honeymoon started early',
    body: 'Dana took her veil back from the swan and called the front seat. “It was our money,” she told Detective Sloane. By midnight you were on the lake. You pedaled. Patricia is on the dock with her notebook.',
  },
  confession: {
    title: 'You told the truth',
    body: 'The bag was under the swan’s seat, with eleven cards of chocolate in it. Dana looked at you, then at the swan. She took the swan on the honeymoon. You waved from the dock.',
  },
  arrested: {
    title: 'You’re going to the station',
    bad: true,
    body: 'You left in a police car, in your tux. Somebody had hung a “Just Married” sign on the back, and nobody took it down. The swan was towed as evidence. By the neck.',
  },
};

export const wedding: CaseFile = {
  id: 'wedding',
  title: 'The Wedding Envelopes',
  teaser: 'You’re the groom. The bag of cash gifts is missing, and you were the last one holding it.',
  price: '$2.99',
  intro: [
    'You’re Owen, the groom. You spent $4,000 of the wedding cash on a pedal boat shaped like a swan. And you weren’t even the first to reach into the bag. Your mother-in-law called the police.',
    'You’re in the bridal suite, across the dance floor. Every time the police try to cross, the conga line swallows them. Use that time to clean the evidence off your phone. Delete everything and they will know.',
  ],
  owner: 'Owen’s phone',
  clock: '22:05',
  arrival: { steps: 5, at: 'Police on lap {n} of the conga line', waiting: 'The police are waiting by the dance floor', delay: 'The police are now leading the conga line', late: 'You’re out of time. The conga line is over, the phone is in your hand and the swan is in the corner.' },
  threads, photos, notes, voices, balance: '$31', bank, favors, live, evidence, questions: withLive(questions, live), endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'both' : 'confession';
    if (t.suspicion >= ARREST_AT) return 'arrested';
    if (flagged(t, 'turned')) return 'freddy';
    // A written confession she has read cannot be talked away; only a bigger thief distracts her.
    if (t.caughtBy.includes('v2')) return 'arrested';
    if (flagged(t, 'framed')) return 'best_man';
    if (claimed(t, 'shared')) return 'shared';
    if (flagged(t, 'bride')) return 'honeymoon';
    return 'got_away';
  },
};
