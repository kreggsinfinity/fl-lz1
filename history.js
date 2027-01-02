// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The Art of Unhurried Mornings",
    "date": "2026-10-15T08:09:53.953606",
    "duration_sec": 75.28,
    "duration_min": 1.25,
    "video_file": "podcast_ep1_20261015_080823.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Finding Quiet in the Everyday: Cultivating Inner Peace",
    "date": "2026-10-15T08:49:32.789771",
    "duration_sec": 1121.69,
    "duration_min": 18.69,
    "video_file": "podcast_ep2_20261015_083217.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Savoring Small Moments: The Gentle Power of Noticing",
    "date": "2026-10-16T05:55:51.126058",
    "duration_sec": 1205.57,
    "duration_min": 20.09,
    "video_file": "podcast_ep3_20261016_054126.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Whispers of Calm: Listening to Your Inner Landscape",
    "date": "2026-10-17T05:44:00.302434",
    "duration_sec": 1194.48,
    "duration_min": 19.91,
    "video_file": "podcast_ep4_20261017_052652.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "The Gentle Art of Letting Go: Finding Peace in Imperfection",
    "date": "2026-10-18T05:52:57.969825",
    "duration_sec": 1217.88,
    "duration_min": 20.3,
    "video_file": "podcast_ep5_20261018_053805.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "The Gentle Rhythm of Rest: Finding Stillness in Busy Lives",
    "date": "2026-10-19T06:12:36.043584",
    "duration_sec": 1226.33,
    "duration_min": 20.44,
    "video_file": "podcast_ep6_20261019_055600.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "The Gentle Architecture of Thought: Building Calm Mental Spaces",
    "date": "2026-10-20T06:02:48.221454",
    "duration_sec": 1207.94,
    "duration_min": 20.13,
    "video_file": "podcast_ep7_20261020_054839.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "The Quiet Language of Your Breath: A Pathway to Present Moment Awareness",
    "date": "2026-10-21T06:04:59.563680",
    "duration_sec": 1112.97,
    "duration_min": 18.55,
    "video_file": "podcast_ep8_20261021_055121.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "The Gentle Practice of Mindful Wandering: Exploring Inner Worlds with Ease",
    "date": "2026-10-22T06:12:44.286383",
    "duration_sec": 1203.0,
    "duration_min": 20.05,
    "video_file": "podcast_ep9_20261022_055509.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "The Gentle Echo: Listening to Your Own Wisdom",
    "date": "2026-10-23T06:34:28.207653",
    "duration_sec": 1258.22,
    "duration_min": 20.97,
    "video_file": "podcast_ep10_20261023_061754.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "The Gentle Art of Pausing: Finding Clarity in the Space Between Thoughts",
    "date": "2026-10-24T06:00:46.528830",
    "duration_sec": 1300.56,
    "duration_min": 21.68,
    "video_file": "podcast_ep11_20261024_053613.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "The Gentle Flow of Words: Cultivating Mindful Expression",
    "date": "2026-10-25T06:07:48.724675",
    "duration_sec": 1244.23,
    "duration_min": 20.74,
    "video_file": "podcast_ep12_20261025_055105.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "The Gentle Embrace of Solitude: Finding Joy in Your Own Company",
    "date": "2026-10-26T06:28:42.151868",
    "duration_sec": 1196.9,
    "duration_min": 19.95,
    "video_file": "podcast_ep13_20261026_060841.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "The Gentle Practice of 'Slow Seeing': Discovering Beauty in the Ordinary",
    "date": "2026-10-27T06:28:48.686517",
    "duration_sec": 1342.46,
    "duration_min": 22.37,
    "video_file": "podcast_ep14_20261027_060706.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "The Gentle Art of 'Slow Reading': Unlocking Deeper Meaning and Calm",
    "date": "2026-10-28T07:07:51.502510",
    "duration_sec": 1171.73,
    "duration_min": 19.53,
    "video_file": "podcast_ep15_20261028_064522.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "The Gentle Art of 'Slow Speaking': Finding Your Calm Voice in Conversation",
    "date": "2026-10-29T07:10:33.118396",
    "duration_sec": 1203.45,
    "duration_min": 20.06,
    "video_file": "podcast_ep16_20261029_065245.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "The Gentle Art of 'Slow Listening': Tuning into the World Around You",
    "date": "2026-10-30T07:08:10.104581",
    "duration_sec": 1307.73,
    "duration_min": 21.8,
    "video_file": "podcast_ep17_20261030_065600.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "The Gentle Art of 'Slow Noticing': Cultivating Deeper Awareness in English",
    "date": "2026-10-31T07:01:13.792830",
    "duration_sec": 1145.76,
    "duration_min": 19.1,
    "video_file": "podcast_ep18_20261031_065014.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "The Gentle Art of 'Slow Reflection': Unpacking Your Day with Calm",
    "date": "2026-11-01T07:32:18.490006",
    "duration_sec": 1161.98,
    "duration_min": 19.37,
    "video_file": "podcast_ep19_20261101_071555.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "The Gentle Art of 'Slow Dreaming': Cultivating Restful Inner Worlds",
    "date": "2026-11-02T07:48:05.827036",
    "duration_sec": 1214.83,
    "duration_min": 20.25,
    "video_file": "podcast_ep20_20261102_073055.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "The Gentle Art of 'Slow Sketching': Capturing Moments with Calm Observation",
    "date": "2026-11-03T08:02:19.959907",
    "duration_sec": 1255.39,
    "duration_min": 20.92,
    "video_file": "podcast_ep21_20261103_074508.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "The Gentle Art of 'Slow Appreciating': Finding English Joy in Simple Pleasures",
    "date": "2026-11-04T07:41:45.450146",
    "duration_sec": 1231.17,
    "duration_min": 20.52,
    "video_file": "podcast_ep22_20261104_072412.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "The Gentle Art of 'Slow Questioning': Unlocking Deeper Understanding and Connection",
    "date": "2026-11-05T08:03:05.689870",
    "duration_sec": 1231.51,
    "duration_min": 20.53,
    "video_file": "podcast_ep23_20261105_074931.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "The Gentle Art of 'Slow Exploring': Discovering New English Words with Ease",
    "date": "2026-11-06T08:06:18.376382",
    "duration_sec": 1209.26,
    "duration_min": 20.15,
    "video_file": "podcast_ep24_20261106_074945.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "The Gentle Art of 'Slow Translation': Bridging Worlds with Thoughtful Language",
    "date": "2026-11-07T07:12:46.856957",
    "duration_sec": 1272.38,
    "duration_min": 21.21,
    "video_file": "podcast_ep25_20261107_065724.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "The Gentle Art of 'Slow Understanding': Unpacking Nuance in English Conversation",
    "date": "2026-11-08T07:15:46.958730",
    "duration_sec": 1218.58,
    "duration_min": 20.31,
    "video_file": "podcast_ep26_20261108_070447.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "The Gentle Art of 'Slow Journaling': Unlocking Your Inner English Voice",
    "date": "2026-11-09T07:59:42.524064",
    "duration_sec": 1147.97,
    "duration_min": 19.13,
    "video_file": "podcast_ep27_20261109_074825.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "The Gentle Art of 'Slow Storytelling': Weaving Calm Narratives in English",
    "date": "2026-11-10T08:32:14.689477",
    "duration_sec": 1276.46,
    "duration_min": 21.27,
    "video_file": "podcast_ep28_20261110_081355.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "How to Stop Translating in Your Head",
    "date": "2026-11-11T07:53:24.811458",
    "duration_sec": 1233.12,
    "duration_min": 20.55,
    "video_file": "podcast_ep29_20261111_073904.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "The Gentle Art of 'Slow Observing': Seeing English Details Unfold",
    "date": "2026-11-12T08:25:31.068472",
    "duration_sec": 1283.71,
    "duration_min": 21.4,
    "video_file": "podcast_ep30_20261112_080720.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Finding Solace in Solitude",
    "date": "2026-11-13T07:59:58.802279",
    "duration_sec": 1169.4,
    "duration_min": 19.49,
    "video_file": "podcast_ep31_20261113_074331.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "The Gentle Art of 'Slow Musing': Cultivating Thoughtful English Reflection",
    "date": "2026-11-14T07:42:54.058569",
    "duration_sec": 1141.75,
    "duration_min": 19.03,
    "video_file": "podcast_ep32_20261114_072940.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "The Gentle Art of 'Slow Pronunciation': Shaping Calm English Sounds",
    "date": "2026-11-15T07:57:25.110553",
    "duration_sec": 1177.68,
    "duration_min": 19.63,
    "video_file": "podcast_ep33_20261115_074244.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "The Gentle Art of 'Slow Responding': Finding Your Calm Voice in Conversation",
    "date": "2026-11-16T08:03:14.844794",
    "duration_sec": 1224.45,
    "duration_min": 20.41,
    "video_file": "podcast_ep34_20261116_074828.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "The Language of Kindness",
    "date": "2026-11-17T09:14:56.536027",
    "duration_sec": 1178.09,
    "duration_min": 19.63,
    "video_file": "podcast_ep35_20261117_085719.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "The Gentle Art of 'Slow Connecting': Building Deeper English Understanding",
    "date": "2026-11-18T08:37:10.121939",
    "duration_sec": 1231.68,
    "duration_min": 20.53,
    "video_file": "podcast_ep36_20261118_082258.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "The Gentle Art of 'Slow Rephrasing': Finding Your Calm English Voice",
    "date": "2026-11-19T08:51:52.956167",
    "duration_sec": 1238.38,
    "duration_min": 20.64,
    "video_file": "podcast_ep37_20261119_083432.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "The Gentle Art of 'Slow Immersing': Letting English Naturally Unfold",
    "date": "2026-11-20T08:31:03.526625",
    "duration_sec": 1195.51,
    "duration_min": 19.93,
    "video_file": "podcast_ep38_20261120_081652.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "The Gentle Art of 'Slow Unpacking': Delving Deeper into English Understanding",
    "date": "2026-11-21T08:26:33.070015",
    "duration_sec": 1242.79,
    "duration_min": 20.71,
    "video_file": "podcast_ep39_20261121_080844.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "The Gentle Art of 'Slow Wandering': Exploring English Vocabulary with Curiosity",
    "date": "2026-11-22T08:07:21.977129",
    "duration_sec": 1141.82,
    "duration_min": 19.03,
    "video_file": "podcast_ep40_20261122_075410.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "The Gentle Art of 'Slow Breathing': Finding Calm in Every English Word",
    "date": "2026-11-23T09:02:15.742789",
    "duration_sec": 1205.78,
    "duration_min": 20.1,
    "video_file": "podcast_ep41_20261123_084748.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "The Gentle Art of 'Slow Clarifying': Unlocking Clearer English Understanding",
    "date": "2026-11-24T11:01:09.006250",
    "duration_sec": 1162.7,
    "duration_min": 19.38,
    "video_file": "podcast_ep42_20261124_104702.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "The Gentle Art of 'Slow Paraphrasing': Unlocking Meaning with Calm English",
    "date": "2026-11-25T10:00:43.390598",
    "duration_sec": 1174.3,
    "duration_min": 19.57,
    "video_file": "podcast_ep43_20261125_094235.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "The Gentle Art of 'Slow Pausing': Embracing Silence for Deeper English Comprehension",
    "date": "2026-11-26T09:37:34.992845",
    "duration_sec": 1227.45,
    "duration_min": 20.46,
    "video_file": "podcast_ep44_20261126_091828.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 45,
    "topic": "The Gentle Art of 'Slow Dreaming': Cultivating Restful Inner Worlds in English",
    "date": "2026-11-27T09:50:38.659331",
    "duration_sec": 1137.53,
    "duration_min": 18.96,
    "video_file": "podcast_ep45_20261127_093351.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 46,
    "topic": "The Gentle Art of 'Slow Recharging': Finding English Energy in Quiet Moments",
    "date": "2026-11-28T09:00:29.265591",
    "duration_sec": 1168.92,
    "duration_min": 19.48,
    "video_file": "podcast_ep46_20261128_084711.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "Letting Go of Language Perfection",
    "date": "2026-11-29T08:48:54.458760",
    "duration_sec": 1266.26,
    "duration_min": 21.1,
    "video_file": "podcast_ep47_20261129_083056.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "The Gentle Art of 'Slow Listening to Silence': Finding English Meaning in the Quiet",
    "date": "2026-11-30T09:57:31.218805",
    "duration_sec": 1246.85,
    "duration_min": 20.78,
    "video_file": "podcast_ep48_20261130_094008.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "The Gentle Art of 'Slow Noticing': Uncovering English Nuances in Everyday Moments",
    "date": "2026-12-01T17:30:27.900158",
    "duration_sec": 1192.58,
    "duration_min": 19.88,
    "video_file": "podcast_ep49_20261201_171906.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "A Cup of Warm Tea and Memories",
    "date": "2026-12-02T22:44:58.118705",
    "duration_sec": 1117.7,
    "duration_min": 18.63,
    "video_file": "podcast_ep50_20261202_223434.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "Mindful Walking Through the Woods",
    "date": "2026-12-04T02:11:09.276198",
    "duration_sec": 1288.61,
    "duration_min": 21.48,
    "video_file": "podcast_ep51_20261204_015403.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "The Gentle Art of 'Slow Sketching': Capturing English Moments Visually",
    "date": "2026-12-05T09:09:37.891104",
    "duration_sec": 1087.32,
    "duration_min": 18.12,
    "video_file": "podcast_ep52_20261205_085418.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "The Healing Power of Patience",
    "date": "2026-12-06T08:53:20.359365",
    "duration_sec": 1122.21,
    "duration_min": 18.7,
    "video_file": "podcast_ep53_20261206_084058.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "The Gentle Art of 'Slow Unfurling': Releasing Thoughts for Clearer English Expression",
    "date": "2026-12-07T09:48:56.389735",
    "duration_sec": 1215.74,
    "duration_min": 20.26,
    "video_file": "podcast_ep54_20261207_093853.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "The Gentle Art of 'Slow Savoring': Tasting the Nuances of English Phrases",
    "date": "2026-12-08T12:03:57.476888",
    "duration_sec": 1203.38,
    "duration_min": 20.06,
    "video_file": "podcast_ep55_20261208_114604.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "The Gentle Art of 'Slow Unwinding': Releasing English Tension for Peaceful Comprehension",
    "date": "2026-12-09T12:47:19.187764",
    "duration_sec": 1136.88,
    "duration_min": 18.95,
    "video_file": "podcast_ep56_20261209_123113.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "The Gentle Art of 'Slow Re-reading': Unlocking Deeper Layers of English Meaning",
    "date": "2026-12-10T15:27:27.244503",
    "duration_sec": 1143.65,
    "duration_min": 19.06,
    "video_file": "podcast_ep57_20261210_151326.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "The Gentle Art of 'Slow Decluttering': Clearing Your Mind for Clearer English",
    "date": "2026-12-11T16:31:30.524698",
    "duration_sec": 1213.94,
    "duration_min": 20.23,
    "video_file": "podcast_ep58_20261211_161411.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "The Gentle Art of 'Slow Attuning': Harmonizing Your Inner Voice with English Flow",
    "date": "2026-12-12T15:43:19.720961",
    "duration_sec": 1156.92,
    "duration_min": 19.28,
    "video_file": "podcast_ep59_20261212_152922.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "The Gentle Art of 'Slow Appreciating': Finding Joy in English Simplicity",
    "date": "2026-12-13T14:34:02.106577",
    "duration_sec": 1187.33,
    "duration_min": 19.79,
    "video_file": "podcast_ep60_20261213_141807.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "The Gentle Art of 'Slow Sensing': Feeling the Rhythm of English Beyond Words",
    "date": "2026-12-14T15:43:59.102450",
    "duration_sec": 1194.77,
    "duration_min": 19.91,
    "video_file": "podcast_ep61_20261214_152723.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "The Gentle Art of 'Slow Reflecting': Finding Clarity in Quiet English Thought",
    "date": "2026-12-15T20:22:31.740319",
    "duration_sec": 1229.42,
    "duration_min": 20.49,
    "video_file": "podcast_ep62_20261215_200843.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "The Gentle Art of 'Slow Tracing': Mapping Your English Journey with Intention",
    "date": "2026-12-16T12:24:08.123284",
    "duration_sec": 1157.35,
    "duration_min": 19.29,
    "video_file": "podcast_ep63_20261216_121128.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "The Gentle Art of 'Slow Embracing': Welcoming Imperfect English with Peace",
    "date": "2026-12-17T07:13:18.114530",
    "duration_sec": 1155.24,
    "duration_min": 19.25,
    "video_file": "podcast_ep64_20261217_070036.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "The Gentle Art of 'Slow Cultivating': Nurturing Your English Garden",
    "date": "2026-12-18T06:33:44.064215",
    "duration_sec": 1203.55,
    "duration_min": 20.06,
    "video_file": "podcast_ep65_20261218_062317.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "The Gentle Art of 'Slow Anchoring': Finding Your Calm English Center",
    "date": "2026-12-19T06:12:46.497747",
    "duration_sec": 1123.61,
    "duration_min": 18.73,
    "video_file": "podcast_ep66_20261219_060036.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "The Music of Everyday Sounds",
    "date": "2026-12-20T06:16:50.677016",
    "duration_sec": 1289.33,
    "duration_min": 21.49,
    "video_file": "podcast_ep67_20261220_055943.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "Gratitude for the Little Things",
    "date": "2026-12-21T07:15:40.607613",
    "duration_sec": 1288.75,
    "duration_min": 21.48,
    "video_file": "podcast_ep68_20261221_070223.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "The Gentle Art of 'Slow Following': Navigating Narratives with Calm Comprehension",
    "date": "2026-12-22T07:37:40.089981",
    "duration_sec": 1198.1,
    "duration_min": 19.97,
    "video_file": "podcast_ep69_20261222_072647.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "The Gentle Art of 'Slow Observing': Noticing the Unseen in English Conversations",
    "date": "2026-12-23T07:15:25.996321",
    "duration_sec": 1209.07,
    "duration_min": 20.15,
    "video_file": "podcast_ep70_20261223_065908.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "The Gentle Art of 'Slow Connecting': Weaving Meaningful English Threads",
    "date": "2026-12-24T07:31:02.849408",
    "duration_sec": 1228.44,
    "duration_min": 20.47,
    "video_file": "podcast_ep71_20261224_071350.mp4",
    "platform": "None"
  },
  {
    "episode": 72,
    "topic": "The Gentle Art of 'Slow Whispering': Sharing English Secrets with Softness",
    "date": "2026-12-25T07:44:37.171950",
    "duration_sec": 1228.97,
    "duration_min": 20.48,
    "video_file": "podcast_ep72_20261225_073135.mp4",
    "platform": "None"
  },
  {
    "episode": 73,
    "topic": "The Gentle Art of 'Slow Unfolding': Unpacking Meaning with Calm Reflection",
    "date": "2026-12-26T07:23:39.124951",
    "duration_sec": 1266.55,
    "duration_min": 21.11,
    "video_file": "podcast_ep73_20261226_070537.mp4",
    "platform": "None"
  },
  {
    "episode": 74,
    "topic": "The Gentle Art of 'Slow Wandering': Discovering English Wisdom in Unplanned Moments",
    "date": "2026-12-27T07:14:32.561021",
    "duration_sec": 1206.77,
    "duration_min": 20.11,
    "video_file": "podcast_ep74_20261227_065746.mp4",
    "platform": "None"
  },
  {
    "episode": 75,
    "topic": "The Gentle Art of 'Slow Breathing English': Finding Your Calm Voice in Every Word",
    "date": "2026-12-28T08:04:36.144332",
    "duration_sec": 1135.41,
    "duration_min": 18.92,
    "video_file": "podcast_ep75_20261228_075410.mp4",
    "platform": "None"
  },
  {
    "episode": 76,
    "topic": "The Gentle Art of 'Slow Pausing': Finding Your English Breath Between Words",
    "date": "2026-12-29T08:10:13.408504",
    "duration_sec": 1294.97,
    "duration_min": 21.58,
    "video_file": "podcast_ep76_20261229_075910.mp4",
    "platform": "None"
  },
  {
    "episode": 77,
    "topic": "The Gentle Art of 'Slow Gathering': Collecting English Thoughts Like Fallen Leaves",
    "date": "2026-12-30T07:59:15.181069",
    "duration_sec": 1169.3,
    "duration_min": 19.49,
    "video_file": "podcast_ep77_20261230_074611.mp4",
    "platform": "None"
  },
  {
    "episode": 78,
    "topic": "The Healing Power of Patience: Part 8 - Advanced Fluency",
    "date": "2026-12-31T08:02:18.922120",
    "duration_sec": 1294.68,
    "duration_min": 21.58,
    "video_file": "podcast_ep78_20261231_075110.mp4",
    "platform": "None"
  },
  {
    "episode": 79,
    "topic": "The Gentle Art of 'Slow Listening to Silence': Finding English Clarity in the Unspoken",
    "date": "2027-01-01T08:13:52.071007",
    "duration_sec": 1272.82,
    "duration_min": 21.21,
    "video_file": "podcast_ep79_20270101_075958.mp4",
    "platform": "None"
  },
  {
    "episode": 80,
    "topic": "Gratitude for the Little Things: Part 8 - Advanced Fluency",
    "date": "2027-01-02T07:55:41.568321",
    "duration_sec": 1285.87,
    "duration_min": 21.43,
    "video_file": "podcast_ep80_20270102_073815.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
