// Temporary local feed; swap this data source for real content when needed.
export const DEMO_REELS=Object.freeze([
  {
    "id": "demo-1",
    "creator": "spoon.position",
    "initial": "S",
    "caption": "Moved the small spoon to the other side. 4:17 pm.",
    "audio": "Original audio",
    "likes": 731,
    "shares": 19,
    "art": "spoon",
    "comments": [
      [
        "mildly.damp",
        "was it on the left before",
        "2h",
        43
      ],
      [
        "alan_on_occasion",
        "I have that spoon.",
        "1h",
        12
      ],
      [
        "faint.corner",
        "please keep it there",
        "48m",
        7
      ],
      [
        "small_jar_02",
        "the light is different today",
        "23m",
        3
      ]
    ]
  },
  {
    "id": "demo-2",
    "creator": "hallway_archive",
    "initial": "H",
    "caption": "The door was closed when I got here.",
    "audio": "Room tone",
    "likes": 2841,
    "shares": 103,
    "art": "door",
    "comments": [
      [
        "carpet.report",
        "same as yesterday",
        "4h",
        182
      ],
      [
        "left_handed_mug",
        "Is this the second floor",
        "3h",
        29
      ],
      [
        "pale.rectangle",
        "I watched this twice",
        "2h",
        11
      ],
      [
        "ordinary_dave",
        "It's a decent door",
        "14m",
        2
      ]
    ]
  },
  {
    "id": "demo-3",
    "creator": "washer_counting",
    "initial": "W",
    "caption": "Three of them. The fourth is elsewhere.",
    "audio": "Original audio",
    "likes": 86,
    "shares": 4,
    "art": "washers",
    "comments": [
      [
        "flat_surface",
        "I can see three",
        "1d",
        9
      ],
      [
        "handle_with_care_7",
        "do you know where the other one is",
        "6h",
        6
      ],
      [
        "beige_tuesday",
        "one on the right is slightly darker",
        "2h",
        4
      ]
    ]
  },
  {
    "id": "demo-4",
    "creator": "window.at.noon",
    "initial": "N",
    "caption": "12:06. Still like this.",
    "audio": "Outside",
    "likes": 1203,
    "shares": 38,
    "art": "window",
    "comments": [
      [
        "nearly_square",
        "what time was this",
        "5h",
        23
      ],
      [
        "quiet_shelf",
        "12:06 I think",
        "4h",
        17
      ],
      [
        "carol_in_ink",
        "we used to have a window",
        "3h",
        8
      ],
      [
        "single_sock",
        "This is normal where I live",
        "1h",
        2
      ]
    ]
  },
  {
    "id": "demo-5",
    "creator": "one.tile.daily",
    "initial": "T",
    "caption": "Tile 14, facing north.",
    "audio": "Original audio",
    "likes": 417,
    "shares": 8,
    "art": "tile",
    "comments": [
      [
        "grout_observer",
        "the bottom line is a bit longer",
        "8h",
        32
      ],
      [
        "indoor.weather",
        "I prefer tile 11",
        "7h",
        14
      ],
      [
        "plain_biscuit",
        "not sure about this one",
        "3h",
        7
      ]
    ]
  }
].map(r=>Object.freeze({...r,comments:Object.freeze(r.comments.map(([user,text,time,likes])=>Object.freeze({user,text,time,likes})))})));
export function formatCount(value){
 const n=Math.max(0,Math.floor(Number(value)||0));
 if(n>=1000000)return (n/1000000).toFixed(1).replace(/\.0$/,'')+'M';
 if(n>=1000)return (n/1000).toFixed(1).replace(/\.0$/,'')+'K';
 return String(n);
}
export function createReelState(){return {liked:false,saved:false,following:false,comments:[]};}
export function displayedLikes(reel,state){return reel.likes+(state.liked?1:0);}

export function displayedComments(reel,state){return reel.comments.length+state.comments.length;}
export function feedIndex(scrollTop,height,count){return height>0?Math.max(0,Math.min(count-1,Math.round(scrollTop/height))):0;}
