import {MIXED_REELS} from './extra-feed.js';
import {addFanComments} from './profiles.js';
import {seedThread,commentCount} from './comment-threads.js';
// Fictional offline feed; no real accounts or external data.
export const DEMO_REELS=Object.freeze([
  {
    "id": "demo-1",
    "art": "spoon",
    "creator": "hannah.mercer",
    "caption": "Moved the small spoon 4 cm to the right. 4:17 pm.",
    "audio": "Original audio",
    "likes": 1873,
    "shares": 42,
    "reposts": 18,
    "comments": [
      [
        "amy.ferns",
        "was it on the left before",
        "1d",
        75
      ],
      [
        "nathan.ellis",
        "my mum has this exact spoon",
        "12h",
        45
      ],
      [
        "harrybarnes_",
        "4cm seems about right",
        "9h",
        20
      ],
      [
        "olivia.nash",
        "the lighting is better today",
        "6h",
        11
      ],
      [
        "ruby.gibbs",
        "I think it moved too far",
        "4h",
        6
      ],
      [
        "elsie_howe",
        "is the big spoon still there",
        "2h",
        4
      ],
      [
        "freya_bishop",
        "thought this was my kitchen for a second",
        "1h",
        3
      ],
      [
        "conor.field",
        "Can you do it from the other angle",
        "48m",
        2
      ],
      [
        "holly.dean",
        "I watched this on the bus",
        "23m",
        2
      ],
      [
        "reece.winter",
        "looks fine to me",
        "11m",
        1
      ]
    ]
  },
  {
    "id": "demo-2",
    "art": "door",
    "creator": "lewis_dane98",
    "caption": "The hallway door was closed. The handle moved slightly.",
    "audio": "Room tone",
    "likes": 9284,
    "shares": 116,
    "reposts": 50,
    "comments": [
      [
        "ella.copeland",
        "wait for the handle",
        "1d",
        371
      ],
      [
        "lucas.rye",
        "second floor?",
        "12h",
        221
      ],
      [
        "daniel_wren",
        "same colour as our door at work",
        "9h",
        100
      ],
      [
        "oscar.wells",
        "it didn't actually open",
        "6h",
        52
      ],
      [
        "callum.mercer",
        "why did i watch this twice",
        "4h",
        31
      ],
      [
        "megan.priest",
        "the carpet is familiar",
        "2h",
        21
      ],
      [
        "adam.ivey",
        "Is that a fire door",
        "1h",
        15
      ],
      [
        "martha.glen",
        "I heard nothing",
        "48m",
        11
      ],
      [
        "erin.moore",
        "any update on the door",
        "23m",
        8
      ],
      [
        "euan_mckay",
        "that is a nice handle",
        "11m",
        7
      ]
    ]
  },
  {
    "id": "demo-3",
    "art": "washers",
    "creator": "sophie.ellery",
    "caption": "Three washers. The fourth is elsewhere.",
    "audio": "Original audio",
    "likes": 641,
    "shares": 11,
    "reposts": 5,
    "comments": [
      [
        "maya.hughes",
        "i can see all three",
        "1d",
        26
      ],
      [
        "miafenwick",
        "the middle one is smaller no?",
        "12h",
        15
      ],
      [
        "isobel.keene",
        "where did you get these",
        "9h",
        7
      ],
      [
        "rory_hale",
        "could be m8",
        "6h",
        4
      ],
      [
        "sienna.cross",
        "I have a tub full of these",
        "4h",
        2
      ],
      [
        "finley_mason",
        "why is the one on the right moving",
        "2h",
        1
      ],
      [
        "jake.stevens",
        "please find the fourth",
        "1h",
        1
      ],
      [
        "jamal.writes",
        "the surface looks like my desk",
        "48m",
        1
      ],
      [
        "daniel.cho",
        "solid arrangement",
        "23m",
        1
      ]
    ]
  },
  {
    "id": "demo-4",
    "art": "window",
    "creator": "amelia.rowe",
    "caption": "Window at 12:06. The curtain moved a little.",
    "audio": "Outside ambience",
    "likes": 12102,
    "shares": 188,
    "reposts": 81,
    "comments": [
      [
        "alex.lawson",
        "what time was this",
        "1d",
        484
      ],
      [
        "brooke.tanner",
        "12:06 it says",
        "12h",
        288
      ],
      [
        "liam_porter",
        "we used to have a window like that",
        "9h",
        130
      ],
      [
        "naomi.peel",
        "Is that in Leeds",
        "6h",
        68
      ],
      [
        "harper.wade",
        "I like this weather",
        "4h",
        41
      ],
      [
        "alina.kovac",
        "curtain on the left is too short",
        "2h",
        27
      ],
      [
        "fatima.noor",
        "not much happening today",
        "1h",
        19
      ],
      [
        "sanjay.p",
        "my nan has those curtains",
        "48m",
        14
      ],
      [
        "marcus.b",
        "looks windy",
        "23m",
        11
      ],
      [
        "matt.bale",
        "I thought the cloud would come back",
        "11m",
        9
      ]
    ]
  },
  {
    "id": "demo-5",
    "art": "tile",
    "creator": "oliver_peel",
    "caption": "Tile 14, facing north. A patch of light passes over it.",
    "audio": "Original audio",
    "likes": 2411,
    "shares": 49,
    "reposts": 21,
    "comments": [
      [
        "ruby.hales",
        "I prefer tile 11",
        "1d",
        96
      ],
      [
        "zac.holden",
        "grout needs a bit of work",
        "12h",
        57
      ],
      [
        "sean_lowe",
        "could you show the edge",
        "9h",
        26
      ],
      [
        "maya_levy",
        "pretty sure that's a 30x40",
        "6h",
        14
      ],
      [
        "izzym_04",
        "this is the same as my bathroom",
        "4h",
        8
      ],
      [
        "rachel_lee",
        "why north",
        "2h",
        5
      ],
      [
        "daisyk_",
        "nice colour actually",
        "1h",
        4
      ],
      [
        "clairewinters_",
        "the light is moving very slowly",
        "48m",
        3
      ]
    ]
  },
  {
    "id": "reel-6",
    "art": "kettle",
    "creator": "nina.harford",
    "caption": "The kettle has started to produce a small amount of steam.",
    "audio": "Kitchen ambience",
    "likes": 5019,
    "shares": 74,
    "reposts": 32,
    "comments": [
      [
        "lucy.ransom",
        "it's not quite boiling yet",
        "1d",
        201
      ],
      [
        "niamh_o",
        "ours does that too",
        "12h",
        120
      ],
      [
        "kai.tan",
        "how much water is in it",
        "9h",
        54
      ],
      [
        "theo.martin",
        "had this kettle in uni",
        "6h",
        28
      ],
      [
        "livs.photos",
        "does the lid leak",
        "4h",
        17
      ],
      [
        "owen.cartwright",
        "I waited for the click",
        "2h",
        11
      ],
      [
        "evie_norton",
        "just let it finish",
        "1h",
        8
      ],
      [
        "luke.marlow",
        "it looks clean",
        "48m",
        6
      ],
      [
        "hollie_day",
        "that counter is nice",
        "23m",
        5
      ]
    ]
  },
  {
    "id": "reel-7",
    "art": "banana",
    "creator": "dylan.frost",
    "caption": "Rotating the banana slightly so the sticker faces the wall.",
    "audio": "Original audio",
    "likes": 8633,
    "shares": 161,
    "reposts": 69,
    "comments": [
      [
        "sofia_rossi",
        "why is the sticker an issue",
        "1d",
        345
      ],
      [
        "mollygreen",
        "that's a decent banana",
        "12h",
        206
      ],
      [
        "anika.sen",
        "I would eat it now",
        "9h",
        93
      ],
      [
        "sarahholmes",
        "mine went brown today",
        "6h",
        49
      ],
      [
        "milohart",
        "the rotation is quite smooth",
        "4h",
        29
      ],
      [
        "sam.peel",
        "show the sticker next time",
        "2h",
        19
      ],
      [
        "josh.halden",
        "this reminds me of yesterday",
        "1h",
        14
      ],
      [
        "jess.rowland",
        "I don't normally turn mine",
        "48m",
        10
      ],
      [
        "jack.fraser",
        "is there another banana out of frame",
        "23m",
        8
      ]
    ]
  },
  {
    "id": "reel-8",
    "art": "lamp",
    "creator": "grace.marlow",
    "caption": "The lampshade has been swinging for a while.",
    "audio": "Room tone",
    "likes": 3267,
    "shares": 57,
    "reposts": 25,
    "comments": [
      [
        "mo.ali",
        "did someone touch it",
        "1d",
        131
      ],
      [
        "benji_harper",
        "the cord looks fine",
        "12h",
        78
      ],
      [
        "charlotte.muir",
        "we have a similar one in the hallway",
        "9h",
        35
      ],
      [
        "zoe.millard",
        "it seems to be slowing",
        "6h",
        18
      ],
      [
        "katiepeck",
        "the bulb looks warm white",
        "4h",
        11
      ],
      [
        "ethan.fisk",
        "I think there's a draft",
        "2h",
        7
      ],
      [
        "aaron.sutton",
        "still watching",
        "1h",
        5
      ],
      [
        "max.parnell",
        "this is actually quite relaxing",
        "48m",
        4
      ]
    ]
  },
  {
    "id": "reel-9",
    "art": "receipt",
    "creator": "harry.west_",
    "caption": "Receipt held down with a mug. The bottom corner is free.",
    "audio": "Kitchen ambience",
    "likes": 1792,
    "shares": 23,
    "reposts": 10,
    "comments": [
      [
        "nathan.ellis",
        "how long is the receipt",
        "1d",
        72
      ],
      [
        "harrybarnes_",
        "I do this with my shopping lists",
        "12h",
        43
      ],
      [
        "olivia.nash",
        "can't read the total",
        "9h",
        19
      ],
      [
        "ruby.gibbs",
        "the corner keeps moving",
        "6h",
        10
      ],
      [
        "elsie_howe",
        "is there anything in the mug",
        "4h",
        6
      ],
      [
        "freya_bishop",
        "that's a nice mug",
        "2h",
        4
      ],
      [
        "conor.field",
        "keep it away from the sink",
        "1h",
        3
      ],
      [
        "holly.dean",
        "did you need the receipt",
        "48m",
        2
      ],
      [
        "reece.winter",
        "Looks like a Tuesday receipt",
        "23m",
        2
      ]
    ]
  },
  {
    "id": "reel-10",
    "art": "basket",
    "creator": "ella.nichols",
    "caption": "Parked the basket. The front wheel is still turning.",
    "audio": "Store ambience",
    "likes": 6744,
    "shares": 91,
    "reposts": 39,
    "comments": [
      [
        "lucas.rye",
        "is this asda",
        "1d",
        270
      ],
      [
        "daniel_wren",
        "the other wheel is stopped",
        "12h",
        161
      ],
      [
        "oscar.wells",
        "that's not a normal basket is it",
        "9h",
        73
      ],
      [
        "callum.mercer",
        "ours doesn't have wheels",
        "6h",
        38
      ],
      [
        "megan.priest",
        "the floor looks very clean",
        "4h",
        23
      ],
      [
        "adam.ivey",
        "why is it still going",
        "2h",
        15
      ],
      [
        "martha.glen",
        "did you spin it by hand",
        "1h",
        11
      ],
      [
        "erin.moore",
        "please show the handle",
        "48m",
        8
      ],
      [
        "euan_mckay",
        "I have one of these at work",
        "23m",
        6
      ]
    ]
  },
  {
    "id": "reel-11",
    "art": "clock",
    "creator": "joshua.hale",
    "caption": "Checking the clock at 3:00:00. It went to 3:00:01.",
    "audio": "Original audio",
    "likes": 482,
    "shares": 17,
    "reposts": 7,
    "comments": [
      [
        "miafenwick",
        "mine does the same thing",
        "1d",
        19
      ],
      [
        "isobel.keene",
        "it's running a little fast",
        "12h",
        11
      ],
      [
        "rory_hale",
        "nice clock",
        "9h",
        5
      ],
      [
        "sienna.cross",
        "could you check it at four",
        "6h",
        3
      ],
      [
        "finley_mason",
        "I looked at my own clock afterwards",
        "4h",
        2
      ],
      [
        "jake.stevens",
        "the second hand is slightly bent",
        "2h",
        1
      ],
      [
        "jamal.writes",
        "this is the only clock I saw today",
        "1h",
        1
      ],
      [
        "daniel.cho",
        "I thought it was going to stop",
        "48m",
        1
      ]
    ]
  },
  {
    "id": "reel-12",
    "art": "sock",
    "creator": "bethany_louise",
    "caption": "One sock drying on the radiator. The other one is upstairs.",
    "audio": "Room tone",
    "likes": 793,
    "shares": 26,
    "reposts": 11,
    "comments": [
      [
        "brooke.tanner",
        "is the radiator on",
        "1d",
        32
      ],
      [
        "liam_porter",
        "it might dry faster flat",
        "12h",
        19
      ],
      [
        "naomi.peel",
        "I have the same socks",
        "9h",
        9
      ],
      [
        "harper.wade",
        "where upstairs",
        "6h",
        4
      ],
      [
        "alina.kovac",
        "don't forget about it",
        "4h",
        3
      ],
      [
        "fatima.noor",
        "the cuff is almost dry",
        "2h",
        2
      ],
      [
        "sanjay.p",
        "had to check if that was mine",
        "1h",
        1
      ],
      [
        "marcus.b",
        "please update when both are dry",
        "48m",
        1
      ]
    ]
  },
  {
    "id": "reel-13",
    "art": "pencil",
    "creator": "aamir.khan_27",
    "caption": "The pencil rolled until it met the eraser.",
    "audio": "Original audio",
    "likes": 11936,
    "shares": 209,
    "reposts": 90,
    "comments": [
      [
        "zac.holden",
        "that was a good stop",
        "1d",
        477
      ],
      [
        "sean_lowe",
        "was the table tilted",
        "12h",
        284
      ],
      [
        "maya_levy",
        "which pencil is that",
        "9h",
        128
      ],
      [
        "izzym_04",
        "I expected it to go past",
        "6h",
        67
      ],
      [
        "rachel_lee",
        "the rubber hasn't moved",
        "4h",
        40
      ],
      [
        "daisyk_",
        "this was on my feed three times",
        "2h",
        27
      ],
      [
        "clairewinters_",
        "I used to have that ruler",
        "1h",
        19
      ],
      [
        "toby.reed",
        "the desk is very level",
        "48m",
        14
      ],
      [
        "georgia.bassett",
        "could you repeat from the other side",
        "23m",
        11
      ]
    ]
  },
  {
    "id": "reel-14",
    "art": "water",
    "creator": "megan.collins",
    "caption": "Topped up the glass by approximately one centimetre.",
    "audio": "Original audio",
    "likes": 2197,
    "shares": 38,
    "reposts": 16,
    "comments": [
      [
        "niamh_o",
        "that is enough water",
        "1d",
        88
      ],
      [
        "kai.tan",
        "how did you measure it",
        "12h",
        52
      ],
      [
        "theo.martin",
        "I like this glass",
        "9h",
        24
      ],
      [
        "livs.photos",
        "looks like more than 1cm to me",
        "6h",
        12
      ],
      [
        "owen.cartwright",
        "the line at the bottom is interesting",
        "4h",
        7
      ],
      [
        "evie_norton",
        "is that tap water",
        "2h",
        5
      ],
      [
        "luke.marlow",
        "I watched the water settle",
        "1h",
        3
      ],
      [
        "hollie_day",
        "no need to add any more",
        "48m",
        3
      ]
    ]
  }
,...MIXED_REELS].map((r,i)=>Object.freeze({...r,comments:Object.freeze(seedThread(r,addFanComments(r,i),i))})));
export function formatCount(value){
 const n=Math.max(0,Math.floor(Number(value)||0));
 if(n>=1000000)return (n/1000000).toFixed(1).replace(/\.0$/,'')+'M';
 if(n>=1000)return (n/1000).toFixed(1).replace(/\.0$/,'')+'K';
 return String(n);
}
export function createReelState(){return {liked:false,saved:false,following:false,reposted:false,comments:[],commentLikes:new Set()};}
export function displayedLikes(reel,state){return reel.likes+(state.liked?1:0);}

export function displayedComments(reel,state){return commentCount(reel,state);}
export function feedIndex(scrollTop,height,count){return height>0&&count>0?Math.max(0,Math.min(count-1,Math.round(scrollTop/height))):0;}

export function displayedReposts(reel,state){return reel.reposts+(state.reposted?1:0);}
export function isDoubleTap(previous,next){return !!previous&&next.time>=previous.time&&next.time-previous.time<=320&&Math.hypot(next.x-previous.x,next.y-previous.y)<=40;}

// Fisher–Yates: fresh mount gets a random order; full-screen moves the same feed.
export function shuffleReels(items,random=Math.random){const result=items.slice();for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
