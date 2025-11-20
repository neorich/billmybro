import { InvoiceStyle, MarketplaceItem } from './types';

export const CURRENCIES = [
  "USD", "EUR", "INR", "Biryani", "Beer", "Chai", "Momos", "Vada Pav", "Public Apology", "Aura Points", "Loyalty", "Exposure", "Crypto"
];

export const DUE_DATES = [
  "Immediately",
  "Yesterday",
  "Before I get mad",
  "When hell freezes over",
  "Upon receipt of shame",
  "Next Business Day",
  "Before I tweet about it"
];

export const MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'dating-support',
    title: 'Dating Support Pkg',
    description: 'Listening to complaints about the same ex for the 4th month in a row.',
    cost: 2500,
    icon: '💔'
  },
  {
    id: 'arrival-tax',
    title: "5 Minutes Away Tax",
    description: "Lying about arrival time resulting in waiting on the sidewalk.",
    cost: 500,
    icon: '⏱️'
  },
  {
    id: 'netflix-mooch',
    title: 'Netflix Password Parasite',
    description: 'Using my premium account since 2019 without paying a cent.',
    cost: 1500,
    icon: '📺'
  },
  {
    id: 'one-bite-scam',
    title: "The 'Just One Bite' Scam",
    description: "Asking for 'just a bite' and proceeding to inhale 40% of the meal.",
    cost: 400,
    icon: '🍔'
  },
  {
    id: 'chai-sutta',
    title: 'Chai Sutta Sponsorship',
    description: 'Permanently borrowing small amounts for tea/cigarettes and developing amnesia.',
    cost: 50,
    icon: '☕'
  },
  {
    id: 'meme-spam',
    title: 'Meme Spam Overload',
    description: 'Sending 15 Instagram reels at 3AM expecting individual replies to each.',
    cost: 300,
    icon: '📱'
  },
  {
    id: 'bathroom-hog',
    title: 'Bathroom Occupation Fee',
    description: 'Spending 45 minutes in the only bathroom scrolling TikTok.',
    cost: 1000,
    icon: '🚽'
  },
  {
    id: 'goa-plan',
    title: 'The Goa Planner Fee',
    description: 'Damages for emotional distress caused by planning a Goa trip that never happened.',
    cost: 1000,
    icon: '🏖️'
  },
  {
    id: 'aux-cord',
    title: 'Aux Cord Violation',
    description: 'Playing trash music during a critical road trip moment.',
    cost: 100,
    icon: '🎵'
  },
  {
    id: 'photographer',
    title: 'The Photographer Fee',
    description: 'Taking 400 photos of you for Instagram until you liked one.',
    cost: 500,
    icon: '📸'
  },
  {
    id: 'fry-tax',
    title: 'Fry Tax',
    description: 'Appropriation of biological starch assets (French Fries).',
    cost: 150,
    icon: '🍟'
  },
  {
    id: 'late-reply',
    title: 'Late Reply Interest',
    description: 'Taking 3-5 business days to reply to a simple "Wyd?".',
    cost: 1000,
    icon: '📨'
  },
  {
    id: 'alarm-snooze',
    title: 'Alarm Clock Terrorism',
    description: 'Snoozing your alarm 14 times and waking up everyone but yourself.',
    cost: 800,
    icon: '⏰'
  },
  {
    id: 'spoiler-tax',
    title: 'Spoiler Tax',
    description: 'Revealing the ending of a show I was obviously about to watch.',
    cost: 5000,
    icon: '🤐'
  },
  {
    id: 'emotional-labor',
    title: 'Emotional Labor Charge',
    description: 'Nodding politely while you explain your crypto investment strategy.',
    cost: 500,
    icon: '🧠'
  },
  {
    id: 'broke-lie',
    title: "The 'I'm Broke' Lie",
    description: 'Claiming poverty but posting stories of expensive cocktails 2 hours later.',
    cost: 2000,
    icon: '🤥'
  },
  {
    id: 'left-on-read',
    title: "Left on Read Tax",
    description: "Opening the message and ignoring it for 48 hours.",
    cost: 300,
    icon: '👀'
  },
  {
    id: 'thermostat-dictator',
    title: "Thermostat Dictator",
    description: "Changing the AC temperature to arctic tundra settings without consensus.",
    cost: 600,
    icon: '❄️'
  },
  {
    id: 'gym-flake',
    title: "Gym Flake Fee",
    description: "Making me wake up at 6AM for the gym and then canceling.",
    cost: 800,
    icon: '💪'
  },
  {
    id: 'hotspot-leech',
    title: "Hotspot Leeching",
    description: "Draining my mobile data because you refuse to get a better plan.",
    cost: 200,
    icon: '📡'
  },
  {
    id: 'driver-duty',
    title: "Designated Driver Tax",
    description: "Being the only sober person while you sang wrong lyrics for 2 hours.",
    cost: 1500,
    icon: '🚗'
  },
  {
    id: 'borrowed-clothes',
    title: "The Black Hole Wardrobe",
    description: "Retrieval fee for that hoodie I haven't seen since last winter.",
    cost: 2000,
    icon: '👕'
  },
  {
    id: 'grammar-police',
    title: "Grammar Police Fine",
    description: "Correcting 'your' vs 'you're' in the middle of a heated argument.",
    cost: 150,
    icon: '🤓'
  },
  {
    id: 'group-project',
    title: "Group Project Carry",
    description: "Back pain compensation for carrying the entire friendship.",
    cost: 5000,
    icon: '🎒'
  },
  {
    id: 'cancel-plans',
    title: "Last Minute Cancellation",
    description: "Canceling plans when I am already dressed and ready to go.",
    cost: 1200,
    icon: '📅'
  },
  {
    id: 'fact-checker',
    title: "The Fact Checker",
    description: "Googling everything I say in real-time just to prove me wrong.",
    cost: 400,
    icon: '🔍'
  },
  {
    id: 'charger-thief',
    title: "Charger Repossession",
    description: "Borrowing my charger 'for a sec' and keeping it for a year.",
    cost: 750,
    icon: '🔌'
  },
  {
    id: 'chip-cruncher',
    title: "Movie Silence Violation",
    description: "Eating the loudest possible snacks during the quietest part of the movie.",
    cost: 300,
    icon: '🍿'
  },
  {
    id: 'screenshot-snitch',
    title: "Screenshot Snitch",
    description: "Taking a screenshot of a private chat. You know what you did.",
    cost: 5000,
    icon: '📸'
  },
  {
    id: 'voice-note',
    title: "Podcast Monologue",
    description: "Sending a 7-minute voice note instead of just calling me.",
    cost: 200,
    icon: '🎤'
  },
  {
    id: 'backseat-driver',
    title: "Backseat Driving License",
    description: "Gasping dramatically every time I use the brakes.",
    cost: 600,
    icon: '🛑'
  },
  {
    id: 'unsolicited-advice',
    title: "Life Coach Fee",
    description: "Giving profound life advice that nobody asked for.",
    cost: 350,
    icon: '🧘'
  },
  {
    id: 'wet-towel',
    title: "Wet Towel Crime",
    description: "Leaving a wet towel on the bed/couch/floor instead of hanging it up.",
    cost: 450,
    icon: '🧖'
  },
  {
    id: 'empty-ice',
    title: "Empty Ice Tray",
    description: "Using all the ice and putting the empty tray back in the freezer.",
    cost: 900,
    icon: '🧊'
  },
  {
    id: 'speakerphone-public',
    title: "Public Speakerphone",
    description: "Having a full volume conversation on speaker in a quiet room.",
    cost: 1500,
    icon: '📢'
  },
  {
    id: 'pen-chewer',
    title: "Pen Destruction",
    description: "Borrowing my pen and returning it with the cap chewed beyond recognition.",
    cost: 100,
    icon: '🖊️'
  },
  {
    id: 'elevator-spammer',
    title: "Elevator Button Spam",
    description: "Pressing the close door button 50 times as if it makes it faster.",
    cost: 50,
    icon: '🏢'
  },
  {
    id: 'bad-tag',
    title: "The Bad Photo Tag",
    description: "Posting a group photo where you look great and I look like a goblin.",
    cost: 3000,
    icon: '🧟'
  },
  {
    id: 'slow-walker',
    title: "Sidewalk Blocker",
    description: "Walking slowly in the middle of the sidewalk while texting.",
    cost: 600,
    icon: '🚶'
  },
  {
    id: 'toilet-paper',
    title: "Toilet Paper Crime",
    description: "Leaving exactly one square on the roll and not replacing it.",
    cost: 800,
    icon: '🧻'
  },
  {
    id: 'unsolicited-dj',
    title: "Unsolicited DJ",
    description: "Skipping a universally loved song to play your obscure SoundCloud mix.",
    cost: 400,
    icon: '🎧'
  },
  {
    id: 'reply-all',
    title: "Reply All Offender",
    description: "Using 'Reply All' to say 'Thanks' to a company-wide email.",
    cost: 1000,
    icon: '📧'
  },
  {
    id: 'loud-chewer',
    title: "ASMR Violation",
    description: "Chewing with your mouth open so loudly it echoes.",
    cost: 250,
    icon: '👄'
  }
];

export const INITIAL_INVOICE = {
  senderName: '',
  clientName: "Rohan 'The Mooch' Sharma",
  currency: 'Aura Points',
  dueDate: 'Immediately',
  items: [
    {
      id: '1',
      description: 'Compensation for pretending to laugh at your "that\'s what she said" joke',
      originalDescription: 'Bad jokes',
      cost: 5000
    },
    {
      id: '2',
      description: 'Storage fees for the tupperware you swore you returned 8 months ago',
      originalDescription: 'Missing tupperware',
      cost: 150
    }
  ],
  style: InvoiceStyle.CORPORATE,
  invoiceNumber: `INV-${Math.floor(Math.random() * 10000)}`,
  createdAt: new Date().toLocaleDateString(),
};