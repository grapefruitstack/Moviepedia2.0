
import { rows, run } from './db.js';
import db from './db.js';

// Clear existing records so running the seed again
// doesn't create duplicates.
run("DELETE FROM movies");

const movieList=[
{
  id: 1,
  Title: 'Tom and Jerry: Forbidden Compass',
  Score: '0%',
  Ranking: '#1',
  Pic: 'https://resizing.flixster.com/oWoGf_Xs3Keu4XDcxUrhPuxUgbs=/200x300/v2/https://resizing.flixster.com/aUVRq66M_1QdDCqlMaBJZKpp2ds=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzQwN2IzNWVjLWZkODQtNDgxYS04Y2MxLTQ4Y2M3YWQ3MmI2Mi5wbmc=',
  Syn: 'When Tom and Jerry are transported through time to a distant era, they must work together to find a way back home.',
  URL: 'https://www.rottentomatoes.com/m/tom_and_jerry_forbidden_compass',
  Director: 'Gang Zhang',
  Distributor: 'Viva Pictures',
  Genres: 'Kids & Family, Comedy, Adventure, Animation',
  FullSyn: 'When Tom and Jerry are transported through time to a distant era, they must work together to find a way back home.'
},

{
  id: 2,
  Title: 'Ballistic: Ecks vs. Sever',
  Score: '0%',
  Ranking: '#2',
  Pic: 'https://resizing.flixster.com/WuzqyFnFdJjlW1ngJoftKpofT1I=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p29930_p_v8_al.jpg',
  Syn: 'Haunted by the mysterious death of his wife, Jeremiah Ecks (Antonio Banderas) has become a recluse, but the former FBI manhunter is blackmailed back into',
  URL: 'https://www.rottentomatoes.com/m/ballistic_ecks_vs_sever',
  Director: 'Wych Kaosayananda',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Action',
  FullSyn: 'Haunted by the mysterious death of his wife, Jeremiah Ecks (Antonio Banderas) has become a recluse, but the former FBI manhunter is blackmailed back into service to track down an unstoppable ex-DIA operative, code-named Sever (Lucy Liu), who has kidnapped the young son of the head of a secret committee of international security agencies.'
},

{
  id: 3,
  Title: 'One Missed Call',
  Score: '0%',
  Ranking: '#3',
  Pic: 'https://resizing.flixster.com/_p3YVwdkxpqmeAf0YRbZaDvBuuo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p166242_p_v10_aa.jpg',
  Syn: 'When Beth Raymond (Shannyn Sossamon) witnesses the deaths of two friends, she knows there is more at work than just a tragic coincidence; days before',
  URL: 'https://www.rottentomatoes.com/m/one_missed_call',
  Director: 'Éric Valette',
  Distributor: 'Warner Bros.',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'When Beth Raymond (Shannyn Sossamon) witnesses the deaths of two friends, she knows there is more at work than just a tragic coincidence; days before they die, both victims hear their terrifying final moments on cell phones. Though the police think Beth is crazy, detective Jack Andrews (Ed Burns), believes her. Together the pair try to unravel the mystery behind the horrifying messages before their own phone numbers come up.'
},

{
  id: 4,
  Title: 'Left Behind',
  Score: '0%',
  Ranking: '#4',
  Pic: 'https://resizing.flixster.com/V7PrMu0JckTdMzdj7UAb4sPFcYo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10818644_p_v8_ac.jpg',
  Syn: 'The entire planet is thrown into mayhem when millions of people disappear without a trace — all that remains are their clothes and belongings. Unmanned',
  URL: 'https://www.rottentomatoes.com/m/left_behind_2014',
  Director: 'Vic Armstrong',
  Distributor: 'Freestyle Releasing',
  Genres: 'Action, Mystery & Thriller, Sci-Fi',
  FullSyn: 'The entire planet is thrown into mayhem when millions of people disappear without a trace -- all that remains are their clothes and belongings. Unmanned vehicles crash and planes fall from the sky, overwhelming emergency forces and causing massive gridlock, riots and chaos. Airline pilot Ray Steele (Nicolas Cage) struggles to save the lives of the passengers who remain on his flight, while his daughter (Cassi Thomson) races to find her brother and mother, both of whom have disappeared.'
},

{
  id: 5,
  Title: 'A Thousand Words',
  Score: '0%',
  Ranking: '#5',
  Pic: 'https://resizing.flixster.com/dzpegFlueWH6ng8sG8ETBuIq4AY=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8786129_p_v13_ak.jpg',
  Syn: 'Jack McCall (Eddie Murphy) is a selfish literary agent whose fast-talking ways allow him to close any deal. His next target is New Age guru',
  URL: 'https://www.rottentomatoes.com/m/a_thousand_words',
  Director: 'Brian Robbins',
  Distributor: 'Paramount Pictures',
  Genres: 'Comedy',
  FullSyn: 'Jack McCall (Eddie Murphy) is a selfish literary agent whose fast-talking ways allow him to close any deal. His next target is New Age guru Dr. Sinja (Cliff Curtis), but the savvy doctor sees right through Jack. A magical tree appears in Jack\'s yard, and, according to Dr. Sinja, the tree and Jack are connected; every time Jack says a word, a leaf falls from the tree. When the last leaf drops, Jack will die. With just a thousand leaves left, Jack must learn to curb his speech, or he\'s a goner.'
},

{
  id: 6,
  Title: 'Gotti',
  Score: '0%',
  Ranking: '#6',
  Pic: 'https://resizing.flixster.com/UuyEb_UhLDL1g9YiaYOK5xYkxkM=/200x300/v2/https://resizing.flixster.com/x_icUASKzH-QK24RR8MtJiX3bTM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2JiYTQwMzNlLTVkMzctNDQ0OC04MDAwLTIzMGY0OGQyMzViNS53ZWJw',
  Syn: 'Raised on the streets of New York, young John Gotti found his way into the Gambino crime family, eventually having the boss removed and becoming',
  URL: 'https://www.rottentomatoes.com/m/gotti_2018',
  Director: 'Kevin Connolly',
  Distributor: 'Vertical Entertainment',
  Genres: 'Crime, Drama, Biography',
  FullSyn: 'Raised on the streets of New York, young John Gotti found his way into the Gambino crime family, eventually having the boss removed and becoming head of the powerful family. His wife asked only one thing from John: to never expose their children to his profession. But he broke the vow, and John Jr. took his place as his father\'s Capo.'
},

{
  id: 7,
  Title: 'Pinocchio',
  Score: '0%',
  Ranking: '#7',
  Pic: 'https://resizing.flixster.com/QTZyGVtpJzqNfBqAEYloUUzskHU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30976_p_v8_ab.jpg',
  Syn: 'A woodcarver creates a puppet (Roberto Benigni) that longs to become a real boy.',
  URL: 'https://www.rottentomatoes.com/m/pinocchio',
  Director: 'Roberto Benigni',
  Distributor: 'Miramax Films',
  Genres: 'Kids & Family, Fantasy, Comedy, Drama',
  FullSyn: 'A woodcarver creates a puppet (Roberto Benigni) that longs to become a real boy.'
},

{
  id: 8,
  Title: 'SuperBabies: Baby Geniuses 2',
  Score: '0%',
  Ranking: '#8',
  Pic: 'https://resizing.flixster.com/Ois4e1h2IEH01PVeojQ_nsHLNpg=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p34787_v_v8_aa.jpg',
  Syn: 'Toddlers use their special abilities to stop a media mogul (Jon Voight) from altering the minds of children.',
  URL: 'https://www.rottentomatoes.com/m/super_babies_baby_geniuses_2',
  Director: 'Bob Clark',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Kids & Family, Comedy',
  FullSyn: 'Toddlers use their special abilities to stop a media mogul (Jon Voight) from altering the minds of children.'
},

{
  id: 9,
  Title: 'Gold Diggers',
  Score: '0%',
  Ranking: '#9',
  Pic: 'https://resizing.flixster.com/C_hsu_r2PGqDvsBbZ3sC6uW9LSE=/200x300/v2/https://resizing.flixster.com/3ruNL59GPz_yx5SPhDlgSD4ouTc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzQwOTBlY2JiLTBmYzUtNGY1MS1iMGI3LWM4NDVlMWNiOTI5Yy5qcGc=',
  Syn: 'Calvin (Will Friedle) and Leonard (Chris Owen), two broke losers, are arrested for trying to rob rich old sisters Doris (Louise Lasser) and Betty (Renee',
  URL: 'https://www.rottentomatoes.com/m/gold_diggers',
  Director: 'Gary Preisler',
  Distributor: 'Lady Killers Productions LLC',
  Genres: 'Comedy',
  FullSyn: 'Calvin (Will Friedle) and Leonard (Chris Owen), two broke losers, are arrested for trying to rob rich old sisters Doris (Louise Lasser) and Betty (Renee Taylor). The women have a change of heart, drop the charges and invite the boys over to their mansion. Calvin decides he and Leonard should marry the women, and, when they soon die, live off the inheritance. The ladies, however, have run into their own financial troubles and wed the boys with plans of murdering them for insurance money.'
},

{
  id: 10,
  Title: 'The Last Days of American Crime',
  Score: '0%',
  Ranking: '#10',
  Pic: 'https://resizing.flixster.com/lWj-RIijBj8vUsggHvpoP6sP8os=/200x300/v2/https://resizing.flixster.com/kjtIiIeM0sgjOG7gehE2EKrEuIo=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2I1MDQ3YjRjLWQ5NTktNGE5ZC05Y2VlLTcwY2QwMzcyZDVlMy53ZWJw',
  Syn: 'Two men and a woman plan the heist of the century before a government-broadcast signal wipes out crime forever.',
  URL: 'https://www.rottentomatoes.com/m/the_last_days_of_american_crime',
  Director: 'Olivier Megaton',
  Distributor: '',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'Two men and a woman plan the heist of the century before a government-broadcast signal wipes out crime forever.'
},

{
  id: 11,
  Title: 'The Ridiculous 6',
  Score: '0%',
  Ranking: '#11',
  Pic: 'https://resizing.flixster.com/2u3x9HF28oL3JZGMRtGflL-ovkY=/200x300/v2/https://resizing.flixster.com/KAuyLCbrd2-P9DLdKUhA5vE5dCw=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzM0OTkyYjdhLTY1N2UtNDMyZS1iOGFjLTg3ZjRhMzdiYTYyMC53ZWJw',
  Syn: 'White Knife, an orphan raised by Native Americans, discovers that five outlaws are actually his half-brothers. Together, they set out to save their wayward father.',
  URL: 'https://www.rottentomatoes.com/m/the_ridiculous_6',
  Director: 'Frank Coraci',
  Distributor: '',
  Genres: 'Comedy, Western',
  FullSyn: 'White Knife, an orphan raised by Native Americans, discovers that five outlaws are actually his half-brothers. Together, they set out to save their wayward father.'
},

{
  id: 12,
  Title: 'Dark Crimes',
  Score: '0%',
  Ranking: '#12',
  Pic: 'https://resizing.flixster.com/CJjQpgwsxjwCNsH1SvsxSpYB_LY=/200x300/v2/https://resizing.flixster.com/SP7Aro7NK05UeVF6uTSVmJfamKk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzM3NjQ5OTBkLTQ1NTctNGM5OS1iODk0LTY4NWY2YTQ3ODVlYy53ZWJw',
  Syn: 'A hard-boiled detective becomes suspicious of an author when the incidents described in his hit novel resemble the inner-workings of an unsolved murder.',
  URL: 'https://www.rottentomatoes.com/m/dark_crimes',
  Director: 'Alexandros Avranas',
  Distributor: 'Saban Films',
  Genres: 'Crime, Drama, Mystery & Thriller',
  FullSyn: 'A hard-boiled detective becomes suspicious of an author when the incidents described in his hit novel resemble the inner-workings of an unsolved murder.'
},

{
  id: 13,
  Title: 'Stratton',
  Score: '0%',
  Ranking: '#13',
  Pic: 'https://resizing.flixster.com/Gmlw1KuJ2RDlHht5nwclMtDzn8o=/200x300/v2/https://resizing.flixster.com/Ca6fuDVobJaJhYyfA45eky2lLAo=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzA0NGE3Y2JiLWNmOWMtNDU3YS05ZmE1LTI5YmVkYzc0ZmMxZS53ZWJw',
  Syn: 'After the death of his American counterpart, an MI6 agent and his team must race against time to stop a madman from unleashing stolen chemical',
  URL: 'https://www.rottentomatoes.com/m/stratton',
  Director: 'Simon West',
  Distributor: 'Momentum Pictures',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'After the death of his American counterpart, an MI6 agent and his team must race against time to stop a madman from unleashing stolen chemical weapons.'
},

{
  id: 14,
  Title: 'London Fields',
  Score: '0%',
  Ranking: '#14',
  Pic: 'https://resizing.flixster.com/TAiCwOqq9eQuiNPNJFSubxKaKp8=/200x300/v2/https://resizing.flixster.com/hHnQAU8v6Ev86Dmz-_Xa_aWeaPs=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2Q5YjhkODhlLTQwZmYtNDliZC1hZTEyLWM2YmVlZTgwNzlkZS53ZWJw',
  Syn: 'Clairvoyant femme fatale Nicola Six has been living with a dark premonition of her impending death by murder. She begins a tangled love affair with',
  URL: 'https://www.rottentomatoes.com/m/london_fields',
  Director: 'Mathew Cullen',
  Distributor: 'GVN Releasing',
  Genres: 'Mystery & Thriller',
  FullSyn: 'Clairvoyant femme fatale Nicola Six has been living with a dark premonition of her impending death by murder. She begins a tangled love affair with three uniquely different men, one of whom she knows will be her murderer.'
},

{
  id: 15,
  Title: 'The Nutcracker',
  Score: '0%',
  Ranking: '#15',
  Pic: 'https://resizing.flixster.com/0vkOultfvcDAAUpRvz0igA5RHQE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8291726_p_v8_ak.jpg',
  Syn: 'Christmas in Vienna is a dull affair for 9-year-old Mary (Elle Fanning), until her beloved Uncle Albert (Nathan Lane) arrives and gives her a special',
  URL: 'https://www.rottentomatoes.com/m/the_nutcracker_2010',
  Director: 'Andrey Konchalovskiy',
  Distributor: 'Freestyle Releasing',
  Genres: 'Holiday, Musical, Fantasy',
  FullSyn: 'Christmas in Vienna is a dull affair for 9-year-old Mary (Elle Fanning), until her beloved Uncle Albert (Nathan Lane) arrives and gives her a special gift: an enchanted nutcracker. On Christmas night the nutcracker -- named NC -- comes to life and takes Mary to its magical land of sugarplum fairies and talking toys. Mary discovers that the wondrous kingdom faces a dire threat from the evil Rat King, and when the nutcracker is kidnapped, she must rally her new friends to save NC.'
},

{
  id: 16,
  Title: 'Return to the Blue Lagoon',
  Score: '0%',
  Ranking: '#16',
  Pic: 'https://resizing.flixster.com/rIx8-vL9NuMFDMQtzhwXTr_RWOE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8443_p_v8_as.jpg',
  Syn: 'When widow Sarah Hargrave washes ashore on a tropical island with her daughter and adopted son, she learns how to survive and raise the two',
  URL: 'https://www.rottentomatoes.com/m/return_to_the_blue_lagoon',
  Director: 'William Graham',
  Distributor: '',
  Genres: 'Romance',
  FullSyn: 'When widow Sarah Hargrave washes ashore on a tropical island with her daughter and adopted son, she learns how to survive and raise the two children on her own. After her death, the kids -- Lilli and Richard -- are forced to continue their uncivilized lives without any parental guidance, and, as they enter young adulthood, they begin to fall in love. Their Eden-like existence is threatened, however, when outsiders arrive on the island.'
},

{
  id: 17,
  Title: 'Wagons East!',
  Score: '0%',
  Ranking: '#17',
  Pic: 'https://resizing.flixster.com/60sNwB-_Jqfbp14aHeITjJq0XXA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15946_p_v8_aa.jpg',
  Syn: 'When a group of dissatisfied settlers decides they’ve had enough of the Wild West, they hire James Harlow, an alcoholic wagon master, to take them',
  URL: 'https://www.rottentomatoes.com/m/wagons_east',
  Director: 'Peter Markle',
  Distributor: '',
  Genres: 'Comedy, Western',
  FullSyn: 'When a group of dissatisfied settlers decides they\'ve had enough of the Wild West, they hire James Harlow, an alcoholic wagon master, to take them back East. The eclectic but happy bunch includes Dr. Phil, prostitute Belle and openly gay man Julian. But the railroad investors don\'t want it getting out that the West isn\'t a nice place, so they do everything they can to make sure the group never makes it to their destination.'
},

{
  id: 18,
  Title: 'Problem Child',
  Score: '3%',
  Ranking: '#18',
  Pic: 'https://resizing.flixster.com/9nOpOgDVJw60XOrtqdCfZhzt81s=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12251_p_v8_ak.jpg',
  Syn: 'Ben is a good-hearted guy who’s always wanted a son of his own, but so far he and his wife have had no success. The',
  URL: 'https://www.rottentomatoes.com/m/problem_child',
  Director: 'Dennis Dugan',
  Distributor: '',
  Genres: 'Comedy',
  FullSyn: 'Ben is a good-hearted guy who\'s always wanted a son of his own, but so far he and his wife have had no success. The couple adopt Junior, a redheaded hellion who quickly makes their lives miserable. Disaster follows Junior wherever he goes, from camping trips that require emergency-room visits to birthday parties that turn into Grand Guignol affairs. When Ben\'s incensed family tells him to get rid of the boy, he starts to wonder if they might be right.'
},

{
  id: 19,
  Title: 'Cabin Fever',
  Score: '0%',
  Ranking: '#19',
  Pic: 'https://resizing.flixster.com/hJfgvxuqaGJhe_5hKQWK9PX2Ozw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12462566_p_v8_ab.jpg',
  Syn: 'Fresh out of college, five friends (Nadine Crocker, Matthew Daddario, Samuel Davis) face the horrors of a flesh-eating virus while staying at a remote cabin.',
  URL: 'https://www.rottentomatoes.com/m/cabin_fever_2016',
  Director: 'Travis Zariwny',
  Distributor: 'IFC Films',
  Genres: 'Horror',
  FullSyn: 'Fresh out of college, five friends (Nadine Crocker, Matthew Daddario, Samuel Davis) face the horrors of a flesh-eating virus while staying at a remote cabin.'
},

{
  id: 20,
  Title: '3 Strikes',
  Score: '0%',
  Ranking: '#20',
  Pic: 'https://resizing.flixster.com/mqlY1BIRl-fHBJeN_TzA0dhKH5g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24948_v_v8_aa.jpg',
  Syn: 'Rob Douglas (Brian Hooks) is just released from jail. The state adopts a “3 strikes” rule for felons that involves serious penalties. Hooks has 2',
  URL: 'https://www.rottentomatoes.com/m/3_strikes',
  Director: 'DJ Pooh',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Comedy',
  FullSyn: 'Rob Douglas (Brian Hooks) is just released from jail. The state adopts a "3 strikes" rule for felons that involves serious penalties. Hooks has 2 strikes, and wants to change his life for the better. When a friend picks him up, they are pulled over, and his friend shoots at police officers, and Hooks escapes. Now Hooks, a wanted man, must clear his name, as he had nothing to do with the shooting.'
},

{
  id: 21,
  Title: 'The Disappointments Room',
  Score: '0%',
  Ranking: '#21',
  Pic: 'https://resizing.flixster.com/ihQ6qmE4rIqBzYVibUvV93ONU40=/200x300/v2/https://resizing.flixster.com/v8kMk3r7kxJHsAFalev0AE0V1B8=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2VmN2NjMmFjLTY2MmMtNGVhNS1iYjIzLTZhNWUwMjY3ZDU4Ni53ZWJw',
  Syn: 'Dana (Kate Beckinsale), her husband David and their 5-year-old son Lucas start a new life after moving from the hustle and bustle of Brooklyn, N.Y.,',
  URL: 'https://www.rottentomatoes.com/m/the_disappointments_room',
  Director: 'D.J. Caruso',
  Distributor: 'Relativity EuropaCorp Distribution',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'Dana (Kate Beckinsale), her husband David and their 5-year-old son Lucas start a new life after moving from the hustle and bustle of Brooklyn, N.Y., to a stately old manor in the quiet countryside. After settling in, Dana starts to experience terrifying visions and dreams that she cannot explain. The mystery grows when she stumbles upon a secret room in the attic. After finding the key and unlocking the door, Dana discovers the dark history of the family that lived there in the 19th century.'
},

{
  id: 22,
  Title: 'Redline',
  Score: '0%',
  Ranking: '#22',
  Pic: 'https://resizing.flixster.com/HrLvuAdrmzO7Bi3h_aDvwgVXr7g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p166356_p_v8_ak.jpg',
  Syn: 'Beautiful auto mechanic and aspiring singer Natasha gets a gig illegally racing flashy sports cars for wealthy music producer Infamous, who bets big money on',
  URL: 'https://www.rottentomatoes.com/m/redline',
  Director: 'Andy Cheng',
  Distributor: 'Chicago Releasing',
  Genres: 'Action',
  FullSyn: 'Beautiful auto mechanic and aspiring singer Natasha gets a gig illegally racing flashy sports cars for wealthy music producer Infamous, who bets big money on street races with his millionaire friends Jerry and Michael. However, the already dangerous contests spiral out of control when Michael decides to do whatever it takes to get Natasha racing for him, even if that means kidnapping her.'
},

{
  id: 23,
  Title: 'Look Who\'s Talking Now',
  Score: '0%',
  Ranking: '#23',
  Pic: 'https://resizing.flixster.com/HyFNg4zd70jjQNl3QpwrqeLOw_0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15173_p_v8_aa.jpg',
  Syn: 'James (John Travolta) and Mollie Ubriacco (Kirstie Alley) are expanding the family again, this time with Rocks the mutt (Danny DeVito) and Daphne the poodle',
  URL: 'https://www.rottentomatoes.com/m/look_whos_talking_now',
  Director: 'Tom Ropelewski',
  Distributor: '',
  Genres: 'Comedy',
  FullSyn: 'James (John Travolta) and Mollie Ubriacco (Kirstie Alley) are expanding the family again, this time with Rocks the mutt (Danny DeVito) and Daphne the poodle (Diane Keaton), a mismatched pair who spend their time trading insults the humans can\'t hear. Meanwhile, James gets a big break working as a private pilot for cosmetic tycoon Samantha (Lysette Anthony), but his employer is determined to pry him away from his wife, his children and, of course, his dogs.'
},

{
  id: 24,
  Title: 'Highlander II: The Quickening',
  Score: '0%',
  Ranking: '#24',
  Pic: 'https://resizing.flixster.com/Ck7pBqsNzgypC1DmENZP8wy06BY=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13051_p_v8_ah.jpg',
  Syn: 'In this sci-fi/fantasy sequel, Connor MacLeod (Christopher Lambert) has become an elderly man after losing his immortality. Living in a bleak future where the world',
  URL: 'https://www.rottentomatoes.com/m/highlander_2_the_quickening',
  Director: 'Russell Mulcahy',
  Distributor: '',
  Genres: 'Fantasy, Adventure',
  FullSyn: 'In this sci-fi/fantasy sequel, Connor MacLeod (Christopher Lambert) has become an elderly man after losing his immortality. Living in a bleak future where the world is protected from solar radiation by a massive shield, MacLeod regains his youth when he kills two assassins from his home planet. This results in an ongoing battle with the villainous and powerful Gen. Katana (Michael Ironside), but MacLeod receives help when the noble Juan Ramirez (Sean Connery) returns.'
},

{
  id: 25,
  Title: 'Armor',
  Score: '0%',
  Ranking: '#25',
  Pic: 'https://resizing.flixster.com/cSoKHRej7JhkoCn7nHtxxu6wF1g=/200x300/v2/https://resizing.flixster.com/sztYWQ9vBo1gd_Jqi6W_oSXRg_o=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzA1MDc1NGZiLWI5NDQtNDYyMy04M2Y0LTlhMzBiZWE4MzE2ZS5qcGc=',
  Syn: 'Academy Award Nominee Sylvester Stallone and Jason Patric star in an action-packed thriller about the lengths one man will go to save what’s left of',
  URL: 'https://www.rottentomatoes.com/m/armor',
  Director: 'Justin Routt',
  Distributor: 'Lionsgate',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'Academy Award Nominee Sylvester Stallone and Jason Patric star in an action-packed thriller about the lengths one man will go to save what\'s left of his family and reclaim his own life. James and his son Casey are armored truck drivers tasked with delivering a suspicious package. After a violent ambush on the road, James and Casey are trapped until they discover the value of what they have been carrying and join forces to outgun and outwit their attackers.'
},

{
  id: 26,
  Title: 'Homecoming',
  Score: '0%',
  Ranking: '#26',
  Pic: 'https://resizing.flixster.com/aSVI4yKiTDmmnEB0KOSqFd81N4Q=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p3574295_p_v13_aw.jpg',
  Syn: 'A jealous woman (Mischa Barton) plots revenge after her former beau (Matt Long) returns to their hometown with a pretty new girlfriend (Jessica Stroup).',
  URL: 'https://www.rottentomatoes.com/m/1213377-homecoming',
  Director: 'Morgan J. Freeman',
  Distributor: '',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'A jealous woman (Mischa Barton) plots revenge after her former beau (Matt Long) returns to their hometown with a pretty new girlfriend (Jessica Stroup).'
},

{
  id: 27,
  Title: 'Bolero',
  Score: '0%',
  Ranking: '#27',
  Pic: 'https://resizing.flixster.com/sXKtT3A9YD14OOF5DwU1k7CsUiU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8438_p_v10_ab.jpg',
  Syn: 'A 1920s English heiress (Bo Derek) seeks ecstasy with a sheik in Morocco and a bullfighter (Andrea Occhipinti) in Spain.',
  URL: 'https://www.rottentomatoes.com/m/bolero_1984',
  Director: 'John Derek',
  Distributor: '',
  Genres: 'Drama',
  FullSyn: 'A 1920s English heiress (Bo Derek) seeks ecstasy with a sheik in Morocco and a bullfighter (Andrea Occhipinti) in Spain.'
},

{
  id: 28,
  Title: 'Beneath the Darkness',
  Score: '0%',
  Ranking: '#28',
  Pic: 'https://resizing.flixster.com/6_wxhgu-nP89YVkti6WQ3r7hzgk=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8968443_p_v13_ag.jpg',
  Syn: 'Teenagers discover a terrible secret when they break into the home of a mortician whose wife died two years earlier.',
  URL: 'https://www.rottentomatoes.com/m/beneath_the_darkness',
  Director: 'Martin Guigui',
  Distributor: 'Image Entertainment',
  Genres: 'Mystery & Thriller',
  FullSyn: 'Teenagers discover a terrible secret when they break into the home of a mortician whose wife died two years earlier.'
},

{
  id: 29,
  Title: 'Precious Cargo',
  Score: '0%',
  Ranking: '#29',
  Pic: 'https://resizing.flixster.com/dcVcd3t8msgGJs17JkiZ6Ek4_JY=/200x300/v2/https://resizing.flixster.com/e_p0su5kVpUDaxw0kaR1RH4W4Ss=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzc3ZDdiNDdjLWFkMzYtNDMzOS1iZTZiLWIwNDYzOTVmM2Y0MC53ZWJw',
  Syn: 'To get back in the good graces of her murderous boss (Bruce Willis), a seductive thief (Claire Forlani) recruits an ex-lover (Mark-Paul Gosselaar) to steal',
  URL: 'https://www.rottentomatoes.com/m/precious_cargo_2016',
  Director: 'Max Adams',
  Distributor: 'Lionsgate Premiere',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'To get back in the good graces of her murderous boss (Bruce Willis), a seductive thief (Claire Forlani) recruits an ex-lover (Mark-Paul Gosselaar) to steal rare and valuable gems.'
},

{
  id: 30,
  Title: 'Merci Docteur Rey',
  Score: '0%',
  Ranking: '#30',
  Pic: 'https://resizing.flixster.com/gMDwMYmrC8k2DiVupRcthSf0x9g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p85309_v_v11_ab.jpg',
  Syn: 'A gay man tells a woman impersonating a psychiatrist that he witnessed a murder.',
  URL: 'https://www.rottentomatoes.com/m/merci_docteur_rey',
  Director: 'Andrew Litvack',
  Distributor: 'here! Films',
  Genres: 'Comedy, LGBTQ+',
  FullSyn: 'A gay man tells a woman impersonating a psychiatrist that he witnessed a murder.'
},

{
  id: 31,
  Title: 'Max Steel',
  Score: '0%',
  Ranking: '#31',
  Pic: 'https://resizing.flixster.com/5NSA0AlsWOTYS1IYsJtlQ1U03a0=/200x300/v2/https://resizing.flixster.com/O0jh0UW1xgkcgsgCk5DsYAWXMno=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2QyY2RmYzRlLThmY2ItNDJiMi05NTBmLWRkOTU0NjI2YzhhYi53ZWJw',
  Syn: 'Teenager Max McGrath (Ben Winchell) discovers that his body can generate the most powerful energy in the universe. Steel (Josh Brener) is a funny, slightly',
  URL: 'https://www.rottentomatoes.com/m/max_steel',
  Director: 'Stewart Hendler',
  Distributor: 'Open Road',
  Genres: 'Sci-Fi, Adventure, Action, Fantasy',
  FullSyn: 'Teenager Max McGrath (Ben Winchell) discovers that his body can generate the most powerful energy in the universe. Steel (Josh Brener) is a funny, slightly rebellious, techno-organic extraterrestrial who wants to utilize Max\'s skills. When the two meet, they combine to become Max Steel, a superhero with unmatched strength on Earth. They soon learn to rely on each other when Max Steel must square off against an unstoppable enemy from another galaxy.'
},

{
  id: 32,
  Title: 'Killing Me Softly',
  Score: '0%',
  Ranking: '#32',
  Pic: 'https://resizing.flixster.com/GMCUSb1mtAHWfGN2NvtOq7e36Gg=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30742_p_v13_ai.jpg',
  Syn: 'A young American in London begins a passionate and kinky affair with a handsome stranger who may be a killer.',
  URL: 'https://www.rottentomatoes.com/m/killing_me_softly',
  Director: 'Chen Kaige',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Mystery & Thriller, Romance',
  FullSyn: 'A young American in London begins a passionate and kinky affair with a handsome stranger who may be a killer.'
},

{
  id: 33,
  Title: 'Stolen',
  Score: '0%',
  Ranking: '#33',
  Pic: 'https://resizing.flixster.com/miaVtJK-NyNwgooSQSVDcvqpXCg=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p7883425_p_v10_ac.jpg',
  Syn: 'A detective C1 becomes obsessed with solving a child’s 50-year-old murder, uncovering striking similarities between the case and his son’s disappearance.',
  URL: 'https://www.rottentomatoes.com/m/10012207-stolen',
  Director: 'Anders Anderson',
  Distributor: 'IFC Films',
  Genres: 'Mystery & Thriller',
  FullSyn: 'A detective C1 becomes obsessed with solving a child\'s 50-year-old murder, uncovering striking similarities between the case and his son\'s disappearance.'
},

{
  id: 34,
  Title: 'Transylmania',
  Score: '0%',
  Ranking: '#34',
  Pic: 'https://resizing.flixster.com/lnUlD32reiGzF-oIGQ_06Ec2IK0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p7915414_p_v13_ab.jpg',
  Syn: 'College students arrive at a Romanian castle for a semester abroad, unaware that the place is infested with vampires.',
  URL: 'https://www.rottentomatoes.com/m/transylmania',
  Director: 'David Hillenbrand, Scott Hillenbrand',
  Distributor: 'Full Circle Releasing',
  Genres: 'Comedy',
  FullSyn: 'College students arrive at a Romanian castle for a semester abroad, unaware that the place is infested with vampires.'
},

{
  id: 35,
  Title: 'John Henry',
  Score: '0%',
  Ranking: '#35',
  Pic: 'https://resizing.flixster.com/RqKW9IMe35MAkGhA3a2MMjHnLis=/200x300/v2/https://resizing.flixster.com/SnVh9qK0IcXdhWwXn0NaHzSbbmI=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzUxNGI4ZTZkLWM5YzktNGU5ZC05YTJkLTNjZWU5NTI1MmYzMS53ZWJw',
  Syn: 'A quiet man with a violent past has his life changed when an immigrant girl who is on the run from gang violence in South',
  URL: 'https://www.rottentomatoes.com/m/john_henry_2020',
  Director: 'William Forbes',
  Distributor: '',
  Genres: 'Drama, Mystery & Thriller',
  FullSyn: 'A quiet man with a violent past has his life changed when an immigrant girl who is on the run from gang violence in South Los Angeles stumbles into his life.'
},

{
  id: 36,
  Title: 'Dark Tide',
  Score: '0%',
  Ranking: '#36',
  Pic: 'https://resizing.flixster.com/Tb4vI5S3vK-FcTmYvQaetXspPpQ=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9052169_p_v10_aa.jpg',
  Syn: 'A traumatized shark expert (Halle Berry) must battle her own fears to lead a thrill-seeking businessman on a dive into a dangerous section of water',
  URL: 'https://www.rottentomatoes.com/m/dark_tide_2011',
  Director: 'John Stockwell',
  Distributor: 'Wrekin Hill Ent.',
  Genres: 'Adventure, Mystery & Thriller, Drama',
  FullSyn: 'A traumatized shark expert (Halle Berry) must battle her own fears to lead a thrill-seeking businessman on a dive into a dangerous section of water known as "Shark Alley."'
},

{
  id: 37,
  Title: 'Hard Kill',
  Score: '0%',
  Ranking: '#37',
  Pic: 'https://resizing.flixster.com/A4Tgm7_h9BTgyfJzTG2JVeBWnLQ=/200x300/v2/https://resizing.flixster.com/YIChSoBUDeTLhe-ilsCW9I96gUU=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzgwY2I1Yzg5LWJiNGQtNDliMy1hODQ5LWM2MTIzOWM0NzJjNS53ZWJw',
  Syn: 'Mercenaries race against the clock to stop a madman from using a computer program to wreak havoc around the globe.',
  URL: 'https://www.rottentomatoes.com/m/hard_kill',
  Director: 'Matt Eskandari',
  Distributor: '',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'Mercenaries race against the clock to stop a madman from using a computer program to wreak havoc around the globe.'
},

{
  id: 38,
  Title: 'Folks!',
  Score: '0%',
  Ranking: '#38',
  Pic: 'https://resizing.flixster.com/SOECDaize1OP5BCOI0wtm_H4e9c=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13983_v_v8_aa.jpg',
  Syn: 'When Jon (Tom Selleck), a well-heeled professional, visits his mother, Mildred (Anne Jackson), in the hospital, he’s unaware of how chaotic his life will soon',
  URL: 'https://www.rottentomatoes.com/m/folks',
  Director: 'Ted Kotcheff',
  Distributor: '',
  Genres: 'Comedy',
  FullSyn: 'When Jon (Tom Selleck), a well-heeled professional, visits his mother, Mildred (Anne Jackson), in the hospital, he\'s unaware of how chaotic his life will soon become. After his father, Harry (Don Ameche), burns down his mobile home, Jon invites his parents to stay with him. Soon, Jon loses his job, his wife (Wendy Crewson) leaves with his children and his sister, Arlene (Christine Ebersole), moves in with her sons. Will his parents\' attempt to intervene only lead to more turbulence?'
},

{
  id: 39,
  Title: 'Alarum',
  Score: '0%',
  Ranking: '#39',
  Pic: 'https://resizing.flixster.com/6KNcPGLwut5rfwHZ4mu6PnA6IZM=/200x300/v2/https://resizing.flixster.com/0dr2Dvwo0V6AnmkezEakwOWIw3E=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzM5YWRmMzVkLTg5NWItNDhiMy05NGEzLWFmY2EzYjhiNGIxMy5qcGc=',
  Syn: 'Academy Award® nominee Sylvester Stallone, Scott Eastwood, Mike Colter, and Willa Fitzgerald star in this explosive action-thriller about two married spies caught in the crosshairs',
  URL: 'https://www.rottentomatoes.com/m/alarum',
  Director: 'Michael Polish',
  Distributor: 'Lionsgate',
  Genres: 'Action, Mystery & Thriller, Crime',
  FullSyn: 'Academy Award® nominee Sylvester Stallone, Scott Eastwood, Mike Colter, and Willa Fitzgerald star in this explosive action-thriller about two married spies caught in the crosshairs of an international intelligence network that will stop at nothing to obtain a critical asset. Joe (Scott Eastwood) and Lara (Willa Fitzgerald) are agents living off the grid whose quiet retreat at a winter resort is blown to shreds when members of the old guard suspect the two may have joined an elite team of rogue spies, known as ALARUM.'
},

{
  id: 40,
  Title: 'Police Academy 4: Citizens on Patrol',
  Score: '0%',
  Ranking: '#40',
  Pic: 'https://resizing.flixster.com/govBktReay60XEpuP-6aU300Yxs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9902_p_v8_ab.jpg',
  Syn: 'Feeling that his squad is not up to snuff, a police commander comes up with an unorthodox plan to hire everyday citizens to work alongside',
  URL: 'https://www.rottentomatoes.com/m/police_academy_4_citizens_on_patrol',
  Director: 'Jim Drake',
  Distributor: '',
  Genres: 'Comedy',
  FullSyn: 'Feeling that his squad is not up to snuff, a police commander comes up with an unorthodox plan to hire everyday citizens to work alongside police officers. Unruly Sgt. Carey Mahoney (Steve Guttenberg) is given the job of training the citizens. At first Mahoney does not take the job seriously, but, when he learns that his nemesis, Capt. Harris (G.W. Bailey), is gunning for his commander\'s job, Mahoney focuses on making the plan work -- and bringing down Harris at the same time.'
},

{
  id: 41,
  Title: 'The Queen\'s Corgi',
  Score: '0%',
  Ranking: '#41',
  Pic: 'https://resizing.flixster.com/orKJXUsZ-lAXJIW9PmyFP4EuAw8=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p16953453_p_v13_aa.jpg',
  Syn: 'When the queen’s favorite dog, Rex, becomes lost, he must make new friends and embrace new adventures to find his way back to the palace.',
  URL: 'https://www.rottentomatoes.com/m/the_queens_corgi',
  Director: 'Vincent Kesteloot, Ben Stassen',
  Distributor: '',
  Genres: 'Kids & Family, Comedy, Animation',
  FullSyn: 'When the queen\'s favorite dog, Rex, becomes lost, he must make new friends and embrace new adventures to find his way back to the palace.'
},

{
  id: 42,
  Title: 'Simon Sez',
  Score: '0%',
  Ranking: '#42',
  Pic: 'https://resizing.flixster.com/4Q5bW0PBvkEoZMXuqHgOPzCZpGs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p23983_p_v8_aa.jpg',
  Syn: 'Interpol agent Simon (Dennis Rodman) is gathering information about the weapons trade on the French Riviera and trying to pinpoint the man at its center….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/simon_sez',
  Director: 'Kevin Alyn Elders',
  Distributor: 'Independent Artists',
  Genres: 'Action, Comedy',
  FullSyn: 'Interpol agent Simon (Dennis Rodman) is gathering information about the weapons trade on the French Riviera and trying to pinpoint the man at its center. Meanwhile, Nick (Dane Cook) -- an old classmate of Simon\'s -- asks him for help. Nick needs to rescue his employer\'s daughter, who appears to have been kidnapped by the same people Simon is tracking down. The pair must get to the bottom of the increasingly dangerous situation with the help of two monks and a feisty woman.'
},

{
  id: 43,
  Title: 'Alone in the Dark',
  Score: '1%',
  Ranking: '#43',
  Pic: 'https://resizing.flixster.com/2vD66xTlMju_K-VwGho1pj1aeAs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p35313_p_v8_am.jpg',
  Syn: 'When the investigations of supernatural detective Edward Carnby (Christian Slater) led him to uncover a long-lost tribe called the Abskani, he finds out that they',
  URL: 'https://www.rottentomatoes.com/m/alone_in_the_dark',
  Director: 'Uwe Boll',
  Distributor: 'Lionsgate Films',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'When the investigations of supernatural detective Edward Carnby (Christian Slater) led him to uncover a long-lost tribe called the Abskani, he finds out that they worshipped demons. These evil creatures are now attempting to resurface in the world, and Edward can stop them only with the help of Aline Cedrac (Tara Reid), an archeologist who also happens to be his old flame. With sinister forces attempting to take over Edward\'s mind, can he and Aline stop them before it\'s too late?'
},

{
  id: 44,
  Title: 'The Master of Disguise',
  Score: '1%',
  Ranking: '#44',
  Pic: 'https://resizing.flixster.com/grJWAtxZqfOXQ7rnTnqocBooEHs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30113_p_v8_ab.jpg',
  Syn: 'Pistachio Disguisey, a genial waiter at his father Fabrizio’s Italian restaurant, possesses an uncanny knack for mimicry. What he doesn’t know is that his talent',
  URL: 'https://www.rottentomatoes.com/m/master_of_disguise',
  Director: 'Perry Andelin Blake',
  Distributor: 'Columbia Pictures',
  Genres: 'Comedy',
  FullSyn: 'Pistachio Disguisey, a genial waiter at his father Fabrizio\'s Italian restaurant, possesses an uncanny knack for mimicry. What he doesn\'t know is that his talent is genetic, and that he is the descendant of a long line of Masters of Disguise, all of whom have inherited the secret family gift known as Energico. Initially, Pistachio is a klutz, but little by little, he learns to harness his inherited power, and sallies forth to utilize Energico to its fullest.'
},

{
  id: 45,
  Title: 'Daddy Day Camp',
  Score: '1%',
  Ranking: '#45',
  Pic: 'https://resizing.flixster.com/CfMXnuHXsY9HfJ6s_otFCS5jfWw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p167209_p_v13_bd.jpg',
  Syn: 'Spurred on by their wives’ insistence that their children attend summer camp, daycare entrepreneurs Charlie Hinton (Cuba Gooding Jr.) and his friend Phil (Paul Rae)',
  URL: 'https://www.rottentomatoes.com/m/daddy_day_camp',
  Director: 'Fred Savage',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Kids & Family, Comedy',
  FullSyn: 'Spurred on by their wives\' insistence that their children attend summer camp, daycare entrepreneurs Charlie Hinton (Cuba Gooding Jr.) and his friend Phil (Paul Rae) decide to buy their dilapidated alma mater, Camp Driftwood. The men face a near impossible task; not only must they renovate the place, but they face stiff competition from nearby Camp Canola, which is run by Charlie\'s arch-rival, Lance (Lochlyn Munro). Charlie asks his estranged father for help in restoring Driftwood\'s former glory.'
},

{
  id: 46,
  Title: 'Disaster Movie',
  Score: '1%',
  Ranking: '#46',
  Pic: 'https://resizing.flixster.com/cFgQl5ohUcUJsuE-B3EkTjqEWI4=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p180822_p_v10_an.jpg',
  Syn: 'During a fateful night, a group of impossibly attractive 20-somethings (Matt Lanter, Vanessa Minnillo, Kim Kardashian) must dodge a series of man-made and natural disasters….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/disaster_movie',
  Director: 'Jason Friedberg, Aaron Seltzer',
  Distributor: 'Lionsgate Films',
  Genres: 'Comedy',
  FullSyn: 'During a fateful night, a group of impossibly attractive 20-somethings (Matt Lanter, Vanessa Minnillo, Kim Kardashian) must dodge a series of man-made and natural disasters. Twisters, asteroids, earthquakes and singer Amy Winehouse are just some of the perils they face while trying to make their way to safety.'
},

{
  id: 47,
  Title: 'Twisted',
  Score: '3%',
  Ranking: '#47',
  Pic: 'https://resizing.flixster.com/5ZW7hu5Z9Oh6yJ4RdIAHDlbTky0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30761_p_v10_aa.jpg',
  Syn: 'Recently promoted and transferred to the homicide division, Inspector Jessica Shepard feels pressure to prove herself — and what better way than by solving San',
  URL: 'https://www.rottentomatoes.com/m/twisted',
  Director: 'Philip Kaufman',
  Distributor: 'Summit EntertainmentParamount Pictures',
  Genres: 'Mystery & Thriller, Crime, Drama',
  FullSyn: 'Recently promoted and transferred to the homicide division, Inspector Jessica Shepard feels pressure to prove herself -- and what better way than by solving San Francisco\'s latest murder? However, as Shepard and her partner, Mike DeMarco, soon discover, the victim shared a romantic connection to her. As more of Shepard\'s ex-lovers turn up dead, her mind starts to become unstable, and she begins to wonder if she could be the very killer she\'s trying to track down.'
},

{
  id: 48,
  Title: 'Epic Movie',
  Score: '2%',
  Ranking: '#48',
  Pic: 'https://resizing.flixster.com/epyswANllBX6Dj1AcXUxkK2HtE0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p164240_p_v8_aa.jpg',
  Syn: 'Four adult orphans (Kal Penn, Adam Campbell, Faune Chambers, Jayma Mays) have an incredible adventure in a spoof of blockbuster and fantasy films. They visit',
  URL: 'https://www.rottentomatoes.com/m/epic_movie',
  Director: 'Jason Friedberg, Aaron Seltzer',
  Distributor: '20th Century Fox',
  Genres: 'Comedy, Adventure',
  FullSyn: 'Four adult orphans (Kal Penn, Adam Campbell, Faune Chambers, Jayma Mays) have an incredible adventure in a spoof of blockbuster and fantasy films. They visit a bizarre confectioner\'s chocolate factory and enter a mythic realm in which they must help a wise but lusty lion rid the land of a witchy woman.'
},

{
  id: 49,
  Title: 'Crossover',
  Score: '2%',
  Ranking: '#49',
  Pic: 'https://resizing.flixster.com/rFScu42lNu1NHKvYdDvgy--YnNY=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p161396_p_v10_aa.jpg',
  Syn: 'The lives of a gifted athlete and his best friend change when they take a fateful trip to Los Angeles. The young hopefuls must use',
  URL: 'https://www.rottentomatoes.com/m/crossover',
  Director: 'Preston A. Whitmore II',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Drama',
  FullSyn: 'The lives of a gifted athlete and his best friend change when they take a fateful trip to Los Angeles. The young hopefuls must use every skill at their command to topple the reigning streetball champions from their thrones.'
},

{
  id: 50,
  Title: 'Jaws the Revenge',
  Score: '2%',
  Ranking: '#50',
  Pic: 'https://resizing.flixster.com/uy-KFzeJXMqjUyh923rF4cikpu4=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10176_p_v10_aa.jpg',
  Syn: 'The family of widow Ellen Brody (Lorraine Gary) has long been plagued by shark attacks, and this unfortunate association continues when her son is the',
  URL: 'https://www.rottentomatoes.com/m/jaws_the_revenge',
  Director: 'Joseph Sargent',
  Distributor: 'Universal PicturesMCA/Universal Pictures [us]',
  Genres: 'Mystery & Thriller, Horror, Adventure',
  FullSyn: 'The family of widow Ellen Brody (Lorraine Gary) has long been plagued by shark attacks, and this unfortunate association continues when her son is the victim of a massive great white. In mourning, Ellen goes to visit her other son, Michael (Lance Guest), in the Bahamas, where she meets the charming Hoagie Newcombe (Michael Caine). As Ellen and Hoagie begin a relationship, a huge shark appears off the coast of the island, and Ellen\'s trouble with the great whites begins again.'
},

{
  id: 51,
  Title: 'The In Crowd',
  Score: '2%',
  Ranking: '#51',
  Pic: 'https://resizing.flixster.com/lxP9TE0YJdRhN5THp9rWJjVNz_g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p25850_p_v8_aa.jpg',
  Syn: 'Adrien Williams has spent time at a psychiatric hospital, learning to come to terms with a troubled past and is looking for a quiet, anonymous',
  URL: 'https://www.rottentomatoes.com/m/1098652-in_crowd',
  Director: 'Mary Lambert',
  Distributor: 'Morgan Creek ProductionsWarner Bros.',
  Genres: 'Mystery & Thriller',
  FullSyn: 'Adrien Williams has spent time at a psychiatric hospital, learning to come to terms with a troubled past and is looking for a quiet, anonymous life as she begins to re-enter society. But she is too beautiful and self-possessed to be overlooked by the in crowd at the club -a clique of attractive, wealthy people led by Brittany Foster, their leader. Brittany takes Adrien under her wing, showing her the benefits of the privileged life and introducing her to other members of her inner circle.'
},

{
  id: 52,
  Title: 'One for the Money',
  Score: '2%',
  Ranking: '#52',
  Pic: 'https://resizing.flixster.com/n-fIDpv14Xdkwt8XZv32KYBK4mE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8482359_p_v10_aa.jpg',
  Syn: 'New Jersey native Stephanie Plum (Katherine Heigl) has plenty of attitude, even if she is broke after six months of unemployment. Desperate for money, Stephanie',
  URL: 'https://www.rottentomatoes.com/m/one_for_the_money',
  Director: 'Julie Anne Robinson',
  Distributor: 'Lionsgate Films',
  Genres: 'Action, Comedy',
  FullSyn: 'New Jersey native Stephanie Plum (Katherine Heigl) has plenty of attitude, even if she is broke after six months of unemployment. Desperate for money, Stephanie convinces her cousin to give her a job as a recovery agent with his bail-bond company. What she lacks in experience she makes up for in moxie, and she intends to bring in her cousin\'s biggest bail-jumper: Joe Morelli (Jason O\'Mara), a former vice cop and murder suspect who broke Stephanie\'s heart when she was in high school.'
},

{
  id: 53,
  Title: 'Texas Rangers',
  Score: '2%',
  Ranking: '#53',
  Pic: 'https://resizing.flixster.com/YO1DsQlODEy8bD9pnj0WE7ahO30=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24689_p_v10_ab.jpg',
  Syn: 'Texas, 1875. In a land without justice, where chaos reigns, one legendary man, Leander McNelly (Dylan McDermott), is chosen to lead a group of unlikely',
  URL: 'https://www.rottentomatoes.com/m/1111103-texas_rangers',
  Director: 'Steve Miner',
  Distributor: '',
  Genres: 'Western, Adventure',
  FullSyn: 'Texas, 1875. In a land without justice, where chaos reigns, one legendary man, Leander McNelly (Dylan McDermott), is chosen to lead a group of unlikely heroes. These young men, out-manned and out-gunned, must battle an army of renegade outlaws led by the ruthless John King Fisher (Alfred Molina). Sworn to protect the innocent and the women they love (Rachael Leigh Cook), (Leonor Varela), the Rangers risk their lives to put the wrong things right in their beloved homeland.'
},

{
  id: 54,
  Title: 'Meet the Spartans',
  Score: '2%',
  Ranking: '#54',
  Pic: 'https://resizing.flixster.com/6ghqsGm0Us00PNFA74DzBGlXOOs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p175519_p_v12_am.jpg',
  Syn: 'When Xerxes (Ken Davitian), the evil god king of Persia, sends his massive army to Sparta, King Leonidas (Sean Maguire) and 13 strapping warriors rise',
  URL: 'https://www.rottentomatoes.com/m/meet_the_spartans',
  Director: '',
  Distributor: '',
  Genres: '',
  FullSyn: 'When Xerxes (Ken Davitian), the evil god king of Persia, sends his massive army to Sparta, King Leonidas (Sean Maguire) and 13 strapping warriors rise'
},

{
  id: 55,
  Title: 'King\'s Ransom',
  Score: '0%',
  Ranking: '#55',
  Pic: 'https://resizing.flixster.com/aMd4kE2a8LcEW-VLbSR8Vwoe9-I=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p35580_p_v8_ad.jpg',
  Syn: 'When the rich and arrogant Malcolm King (Anthony Anderson) informs his wife, Renee (Kellita Smith), that he plans to divorce her, she becomes intent on',
  URL: 'https://www.rottentomatoes.com/m/kings_ransom',
  Director: 'Jeff Byrd',
  Distributor: 'New Line Cinema',
  Genres: 'Comedy',
  FullSyn: 'When the rich and arrogant Malcolm King (Anthony Anderson) informs his wife, Renee (Kellita Smith), that he plans to divorce her, she becomes intent on taking as much of his money as possible in the settlement. Malcolm devises a way to keep his fortune, but it involves staging his own kidnapping. Unfortunately for Malcolm, numerous people, including the scheming Corey (Jay Mohr), are already planning on abducting him, and there are various inept attempts to procure the wealthy man\'s money.'
},

{
  id: 56,
  Title: 'Strange Wilderness',
  Score: '2%',
  Ranking: '#56',
  Pic: 'https://resizing.flixster.com/Q7cV4hl_So7IjoixzJMV--7CsOE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p171736_p_v8_as.jpg',
  Syn: 'Peter Gaulke takes over when his father, a respected wildlife TV host, dies, but receives far less success. When the show is threatened with cancellation,',
  URL: 'https://www.rottentomatoes.com/m/strange_wilderness',
  Director: 'Fred Wolf',
  Distributor: 'Paramount Pictures',
  Genres: 'Comedy',
  FullSyn: 'Peter Gaulke takes over when his father, a respected wildlife TV host, dies, but receives far less success. When the show is threatened with cancellation, Peter and his know-nothing crew of stoners and idiots realize that only one creature can save the show: Bigfoot.'
},

{
  id: 57,
  Title: 'Baby Geniuses',
  Score: '2%',
  Ranking: '#57',
  Pic: 'https://resizing.flixster.com/5knt1hoPBlexb0yt9kUoLI_DffE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22720_p_v13_ae.jpg',
  Syn: 'Evil partners (Kathleen Turner, Christopher Lloyd) experiment on an infant and send his twin to a reputable research nursery.',
  URL: 'https://www.rottentomatoes.com/m/baby_geniuses',
  Director: 'Bob Clark',
  Distributor: 'Sony Pictures EntertainmentTriStar Pictures',
  Genres: 'Kids & Family, Comedy',
  FullSyn: 'Evil partners (Kathleen Turner, Christopher Lloyd) experiment on an infant and send his twin to a reputable research nursery.'
},

{
  id: 58,
  Title: 'Kickin\' It Old Skool',
  Score: '2%',
  Ranking: '#58',
  Pic: 'https://resizing.flixster.com/4r1zeBHiegiEgzQ_2k_P8qsO-PU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p167430_p_v10_ab.jpg',
  Syn: 'At a talent show in 1986, young Justin Schumacher suffers a head injury and slips into a coma. Twenty years later, Justin (Jamie Kennedy) awakes',
  URL: 'https://www.rottentomatoes.com/m/kickin_it_old_school',
  Director: 'Harvey Glazer',
  Distributor: 'Yari Film Group',
  Genres: 'Comedy',
  FullSyn: 'At a talent show in 1986, young Justin Schumacher suffers a head injury and slips into a coma. Twenty years later, Justin (Jamie Kennedy) awakes with the mindset and experience of a 12-year-old. He decides to reunite the members of his former dance team and revive their short-lived careers.'
},

{
  id: 59,
  Title: 'Nina',
  Score: '2%',
  Ranking: '#59',
  Pic: 'https://resizing.flixster.com/S9yGK1qUBkjITV6dKKpkMfotNSQ=/200x300/v2/https://resizing.flixster.com/30kjmmJWnfju7RNvoPFwCW0SMIA=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzgyOGNlYmNmLTg3NzctNGJkNC1hNzY2LWMyN2IxZGI3M2EyNi53ZWJw',
  Syn: 'Manager Clifton Henderson (David Oyelowo) helps singer and pianist Nina Simone (Zoe Saldana) rediscover her love for music.',
  URL: 'https://www.rottentomatoes.com/m/nina_2016',
  Director: 'Cynthia Mort',
  Distributor: 'RLJ Entertainment',
  Genres: 'Biography, History, Drama, Music',
  FullSyn: 'Manager Clifton Henderson (David Oyelowo) helps singer and pianist Nina Simone (Zoe Saldana) rediscover her love for music.'
},

{
  id: 60,
  Title: 'Because I Said So',
  Score: '3%',
  Ranking: '#60',
  Pic: 'https://resizing.flixster.com/IOLZSZAeWWfZ6qPs1iZDVwVL_DQ=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p163056_p_v10_aa.jpg',
  Syn: 'Daphne Wilder (Diane Keaton) is the proud mother of three women: Milly (Mandy Moore), Maggie (Lauren Graham) and Mae (Piper Perabo), and her love for',
  URL: 'https://www.rottentomatoes.com/m/because_i_said_so',
  Director: 'Michael Lehmann',
  Distributor: 'Universal Pictures',
  Genres: 'Romance, Comedy',
  FullSyn: 'Daphne Wilder (Diane Keaton) is the proud mother of three women: Milly (Mandy Moore), Maggie (Lauren Graham) and Mae (Piper Perabo), and her love for her offspring knows no bounds. Because her youngest, always chooses the wrong man, she decides to take action to prevent Milly from repeating the mistakes of the past. Dating disaster ensues when Daphne tries to achieve her goal by placing an online personal ad for Milly.'
},

{
  id: 61,
  Title: 'Battlefield Earth',
  Score: '3%',
  Ranking: '#61',
  Pic: 'https://resizing.flixster.com/8mcJf1HRXwt5IoMkd5lgkvKyfpc=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p26774_p_v10_ac.jpg',
  Syn: 'In the year 3000, there are no countries, no cities… Earth is a wasteland. And man is an endangered species. As the leader of the',
  URL: 'https://www.rottentomatoes.com/m/battlefield_earth',
  Director: 'Roger Christian',
  Distributor: 'Warner Bros.',
  Genres: 'Sci-Fi, Adventure, Action',
  FullSyn: 'In the year 3000, there are no countries, no cities... Earth is a wasteland. And man is an endangered species. As the leader of the evil Psychlos, Terl and his race have taken over the world\'s natural resources and disregarded everyone and everything else. It\'s up to Jonnie "Goodboy" Tyler, a brave human, to battle the Psychlos and restore normalcy to the world.'
},

{
  id: 62,
  Title: 'Getaway',
  Score: '4%',
  Ranking: '#62',
  Pic: 'https://resizing.flixster.com/W9DR0tz5KXn08zGzcY22xTNeOx8=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9771080_p_v10_aa.jpg',
  Syn: 'Though he used to race cars for a living, Brent Magna (Ethan Hawke) is now pitted against the clock in the most important race of',
  URL: 'https://www.rottentomatoes.com/m/getaway',
  Director: 'Courtney Solomon',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'Though he used to race cars for a living, Brent Magna (Ethan Hawke) is now pitted against the clock in the most important race of his life; an unseen criminal (Jon Voight) has kidnapped Brent\'s wife, and to get her back, he must follow the man\'s instructions to the letter. Brent commandeers the ultimate muscle car -- a custom Ford Shelby GT500 Super Snake -- and, with a tech-savvy young passenger (Selena Gomez), sets out on a high-speed chase to rescue his beloved.'
},

{
  id: 63,
  Title: 'Godsend',
  Score: '2%',
  Ranking: '#63',
  Pic: 'https://resizing.flixster.com/S029rqT77D6-XJM1jz1t5W1qGFw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p34315_p_v8_aa.jpg',
  Syn: 'After Paul Duncan (Greg Kinnear) and his wife, Jessie (Rebecca Romijn-Stamos), lose their young son, Adam (Cameron Bright), in an accident, they are approached by',
  URL: 'https://www.rottentomatoes.com/m/godsend',
  Director: 'Nick Hamm, Frank M. Calo',
  Distributor: 'Lionsgate Films',
  Genres: 'Mystery & Thriller, Horror',
  FullSyn: 'After Paul Duncan (Greg Kinnear) and his wife, Jessie (Rebecca Romijn-Stamos), lose their young son, Adam (Cameron Bright), in an accident, they are approached by Richard Wells (Robert De Niro), a fertility doctor. Wells believes that he can clone Adam and gives Paul and Jessie the option to let him try, but only if they start life over elsewhere. Adam\'s clone proves to be identical to the deceased boy, but, when he reaches his 8th birthday, things begin to go horribly wrong.'
},

{
  id: 64,
  Title: 'Rollerball',
  Score: '3%',
  Ranking: '#64',
  Pic: 'https://resizing.flixster.com/xrpa-VyZ7eIEJ_Vnb6lvpCvq3y0=/200x300/v2/https://resizing.flixster.com/iFd_-3s0QugLc770rUyjHICPKZM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzc5NGQxYTIwLTIzMzYtNDg1OC1hMDMyLWNmMzYxOTViYTUwZS53ZWJw',
  Syn: 'Jonathan is the most popular player in the fastest and most extreme sport of all time: rollerball. Along with teammates Marcus and Aurora, Jonathan is',
  URL: 'https://www.rottentomatoes.com/m/rollerball_2002',
  Director: 'John McTiernan',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Action',
  FullSyn: 'Jonathan is the most popular player in the fastest and most extreme sport of all time: rollerball. Along with teammates Marcus and Aurora, Jonathan is giving viewers what they want: visceral thrills, breakneck speed, and head-slamming action. Things go wrong when rollerball\'s creator, Petrovich, realizes that serious on-court accidents bring higher ratings. Soon Jonathan and his friends are playing for their lives.'
},

{
  id: 65,
  Title: 'Jack and Jill',
  Score: '3%',
  Ranking: '#65',
  Pic: 'https://resizing.flixster.com/S5tp0KFTVP-7scxRRBPtDHoo8Fo=/200x300/v2/https://resizing.flixster.com/r9TEymdxxJ7uAvmQOeGysZ6rV1Y=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzdlMjJhNWRiLWYwMWMtNGZjMS05YWMzLWRhNjEyY2YwYjM1ZS5qcGc=',
  Syn: 'Thanksgiving is usually a happy time, but ad executive Jack (Adam Sandler) dreads the holiday because his twin sister, Jill (also Sandler), makes her annual',
  URL: 'https://www.rottentomatoes.com/m/jack_and_jill_2011',
  Director: 'Dennis Dugan',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Comedy',
  FullSyn: 'Thanksgiving is usually a happy time, but ad executive Jack (Adam Sandler) dreads the holiday because his twin sister, Jill (also Sandler), makes her annual visit. When Jack and his sister get off on the wrong foot, the only way to make it right is to invite her to stay through Hanukkah. But, when actor Al Pacino (Al Pacino), whom Jack desperately needs to star in a commercial, takes a shine to Jill, Jack may be forced to extend his sister\'s visit even longer.'
},

{
  id: 66,
  Title: 'FeardotCom',
  Score: '3%',
  Ranking: '#66',
  Pic: 'https://resizing.flixster.com/hSjpPWGxDJ0f4AS9HNWyrvKD2z0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30272_p_v12_ag.jpg',
  Syn: 'When four bodies are discovered among the industrial decay and urban grime of New York City, brash young detective Mike Reilly (Stephen Dorff) teams with',
  URL: 'https://www.rottentomatoes.com/m/feardotcom_2002',
  Director: 'William Malone',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'When four bodies are discovered among the industrial decay and urban grime of New York City, brash young detective Mike Reilly (Stephen Dorff) teams with ambitious Department of Health researcher Terry Huston (Natascha McElhone) to uncover the cause behind their violent and inexplicable deaths. The only common factor shared by the victims? Each died exactly 48 hours after logging on to feardot.com.'
},

{
  id: 67,
  Title: 'Half Past Dead',
  Score: '3%',
  Ranking: '#67',
  Pic: 'https://resizing.flixster.com/gFN3ZWmRRKz-G54ZOJHgwRMuQ54=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p29998_p_v8_aj.jpg',
  Syn: 'Criminal mastermind Donny/49er One (Morris Chestnut) has set in motion a plan to infiltrate a high-tech prison in order to persuade a death row inmate',
  URL: 'https://www.rottentomatoes.com/m/half_past_dead',
  Director: 'Don Michael Paul',
  Distributor: 'Screen Gems',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'Criminal mastermind Donny/49er One (Morris Chestnut) has set in motion a plan to infiltrate a high-tech prison in order to persuade a death row inmate to reveal the whereabouts of $200 million worth of gold. Undercover FBI agent Sascha (Steven Seagal) must stop him before it\'s too late.'
},

{
  id: 68,
  Title: 'The Roommate',
  Score: '3%',
  Ranking: '#68',
  Pic: 'https://resizing.flixster.com/yQDE-xSED0mli8ov9Ao5TTt1ens=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8323138_p_v8_ah.jpg',
  Syn: 'When Sara (Minka Kelly), a young design student from Iowa, arrives for college in Los Angeles, she is eager to fit in and get to',
  URL: 'https://www.rottentomatoes.com/m/the_roommate',
  Director: 'Christian E. Christiansen',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Mystery & Thriller, Drama',
  FullSyn: 'When Sara (Minka Kelly), a young design student from Iowa, arrives for college in Los Angeles, she is eager to fit in and get to know the big city. Her wealthy roommate, Rebecca (Leighton Meester), is more than eager to take Sara under her wing and show her the ropes. The two become close, but when Sara begins to branch out and make more friends on campus, Rebecca becomes resentful. Alarmed, Sara moves in with her new boyfriend, causing Rebecca\'s behavior to take a violent turn.'
},

{
  id: 69,
  Title: 'Deuces Wild',
  Score: '3%',
  Ranking: '#69',
  Pic: 'https://resizing.flixster.com/DOs3ucmIKAoew7NXEc7bZTNdSOs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p29220_p_v8_aa.jpg',
  Syn: 'Leon (Stephen Dorff) and Bobby (Brad Renfro) are brothers who, with their friends, are determined to maintain the way of life in their neighborhood. They',
  URL: 'https://www.rottentomatoes.com/m/deuces_wild',
  Director: 'Scott Kalvert',
  Distributor: 'United Artists',
  Genres: 'Crime, Drama',
  FullSyn: 'Leon (Stephen Dorff) and Bobby (Brad Renfro) are brothers who, with their friends, are determined to maintain the way of life in their neighborhood. They are "The Deuces," trying to keep things the way they are. Loyalty means everything to them, and protecting friends and family is their main priority. Now, when a violent gang threatens to destroy their neighborhood, the Deuces are forced to fight to shield the world they know from becoming a world they want no part of.'
},

{
  id: 70,
  Title: 'The Mod Squad',
  Score: '3%',
  Ranking: '#70',
  Pic: 'https://resizing.flixster.com/lEEgq-tc3GJ-Ng_ktIfzjh1N3yI=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22803_p_v8_ac.jpg',
  Syn: 'Julie (Claire Danes) is on her way to jail for assault. Arsonist Linc (Omar Epps) is looking at serious prison time. And Pete (Giovanni Ribisi)',
  URL: 'https://www.rottentomatoes.com/m/mod_squad',
  Director: 'Scott Silver',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Drama, Action, Mystery & Thriller, Comedy, Crime',
  FullSyn: 'Julie (Claire Danes) is on her way to jail for assault. Arsonist Linc (Omar Epps) is looking at serious prison time. And Pete (Giovanni Ribisi) is about to be sent away for robbery. Unexpectedly, a Los Angeles police captain named Adam Greer (Dennis Farina) makes them a deal: If they agree to work as an undercover unit investigating drug dealers who prey on teens, Greer will wipe their slates clean. A tragic turn of events quickly finds Julie, Linc and Pete working to clear their names.'
},

{
  id: 71,
  Title: 'Winnie-the-Pooh: Blood and Honey',
  Score: '3%',
  Ranking: '#71',
  Pic: 'https://resizing.flixster.com/wO3xIgJvuAQO8nptz3LI2ugQ6qg=/200x300/v2/https://resizing.flixster.com/x38YTTwZhjxXX8A24ZNCekdc2bc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzBiMTJlNDMwLTVjYmQtNDg4NS1hZGM3LTQ2MTMzNjZkM2VjMy5qcGc=',
  Syn: 'The days of adventures and merriment have come to an end, as Christopher Robin, now a young man, has left Winnie-The-Pooh and Piglet to fend',
  URL: 'https://www.rottentomatoes.com/m/winnie_the_pooh_blood_and_honey',
  Director: 'Rhys Frake-Waterfield',
  Distributor: 'Fathom Events',
  Genres: 'Horror',
  FullSyn: 'The days of adventures and merriment have come to an end, as Christopher Robin, now a young man, has left Winnie-The-Pooh and Piglet to fend for themselves. As time passes, feeling angry and abandoned, the two become feral. After getting a taste for blood, Winnie-The-Pooh and Piglet set off to find a new source of food. It\'s not long before their bloody rampage begins.'
},

{
  id: 72,
  Title: 'Street Fighter: The Legend of Chun-Li',
  Score: '3%',
  Ranking: '#72',
  Pic: 'https://resizing.flixster.com/LyhPiCRjOrFoOYBLtlTu7OL6rLA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p183255_p_v8_ai.jpg',
  Syn: 'In Bangkok, Bison (Neal McDonough), a crime boss, and his henchmen (Michael Clarke Duncan, Josie Ho, Taboo) begin a bid for power in the city’s',
  URL: 'https://www.rottentomatoes.com/m/street_fighter_the_legend_of_chun_li',
  Director: 'Andrzej Bartkowiak',
  Distributor: '20th Century Fox',
  Genres: 'Action, Adventure',
  FullSyn: 'In Bangkok, Bison (Neal McDonough), a crime boss, and his henchmen (Michael Clarke Duncan, Josie Ho, Taboo) begin a bid for power in the city\'s slum, crushing everyone who gets in their way. As the violence escalates, a team of heroes emerges to bring Bison to justice. Fighting on the side of good are Chun-Li (Kristin Kreuk), martial-arts master Gen (Robin Shou), Interpol agent Charlie Nash (Chris Klein) and his partner, Maya Sunee (Moon Bloodgood).'
},

{
  id: 73,
  Title: 'Down to You',
  Score: '4%',
  Ranking: '#73',
  Pic: 'https://resizing.flixster.com/67xSeaiyGZXdKRkNynk55sWbIBA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22644_p_v10_ae.jpg',
  Syn: 'College coeds in New York City, Al (Freddie Prinze Jr.), the son of a celebrity chef (Henry Winkler), and Imogen (Julia Stiles), a talented artist,',
  URL: 'https://www.rottentomatoes.com/m/down_to_you',
  Director: 'Kris Isacsson',
  Distributor: 'Miramax Films',
  Genres: 'Romance, Comedy',
  FullSyn: 'College coeds in New York City, Al (Freddie Prinze Jr.), the son of a celebrity chef (Henry Winkler), and Imogen (Julia Stiles), a talented artist, become smitten the second they lay eyes on one another at a bar. However, the road to happiness is not a smooth one. Outside forces, including a predatory porn star (Selma Blair) who wants to lure Al into her bed, threaten to pull apart the young lovers before their romance has a chance to really flourish.'
},

{
  id: 74,
  Title: 'The Apparition',
  Score: '3%',
  Ranking: '#74',
  Pic: 'https://resizing.flixster.com/gDpjwu1ipkEGmzqrIDt_3HyUt0A=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8846068_p_v8_ag.jpg',
  Syn: 'Plagued by frightening occurrences in their home, Kelly (Ashley Greene) and Ben (Sebastian Stan) learn that a university’s parapsychology experiment produced an entity that is',
  URL: 'https://www.rottentomatoes.com/m/the_apparition',
  Director: 'Todd Lincoln',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Horror',
  FullSyn: 'Plagued by frightening occurrences in their home, Kelly (Ashley Greene) and Ben (Sebastian Stan) learn that a university\'s parapsychology experiment produced an entity that is now haunting them. The malevolent spirit feeds on fear and torments the couple no matter where they run. Desperate, Kelly and Ben turn to a paranormal researcher (Tom Felton), but even with his aid, it may already be too late to save themselves from the terrifying presence.'
},

{
  id: 75,
  Title: 'House of the Dead',
  Score: '3%',
  Ranking: '#75',
  Pic: 'https://resizing.flixster.com/qmDucj_5e2UjmJAn25ihXw5YFEo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p32555_p_v8_ad.jpg',
  Syn: 'Simon (Tyron Leitso) and Greg (Will Sanderson) meet a group of friends and set out to attend a rave on a remote island. When they',
  URL: 'https://www.rottentomatoes.com/m/1126175-house_of_the_dead',
  Director: 'Uwe Boll',
  Distributor: 'Artisan Entertainment',
  Genres: 'Horror, Action',
  FullSyn: 'Simon (Tyron Leitso) and Greg (Will Sanderson) meet a group of friends and set out to attend a rave on a remote island. When they miss the ferry, they decide to ride with Kirk (Jürgen Prochnow), a smuggler. They find the island deserted and discover that the partygoers have been killed by zombies. Now, the group must evade the deadly creatures and try to find safety. However, the only means of escape -- Kirk\'s boat -- has been overrun, forcing the survivors to ward off the undead.'
},

{
  id: 76,
  Title: 'The Haunting of Molly Hartley',
  Score: '3%',
  Ranking: '#76',
  Pic: 'https://resizing.flixster.com/uwDfArOfTi9_Vn1J4DaT2Rx0hHA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p181022_p_v10_ab.jpg',
  Syn: 'After surviving a brutal attack by her insane mother, teenage Molly (Haley Bennett) is eager to get a fresh start at a new school. Attracting',
  URL: 'https://www.rottentomatoes.com/m/haunting_of_molly_hartley',
  Director: 'Mickey Liddell',
  Distributor: 'Freestyle Releasing',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'After surviving a brutal attack by her insane mother, teenage Molly (Haley Bennett) is eager to get a fresh start at a new school. Attracting the attention of one of the school\'s most-popular students (Chace Crawford), she thinks she is finally fitting in and getting her life on track but, on the eve of her 18th birthday, Molly learns the horrifying truth about her devilish legacy.'
},

{
  id: 77,
  Title: 'War of the Worlds',
  Score: '4%',
  Ranking: '#77',
  Pic: 'https://resizing.flixster.com/SRPPfIsfJaa_9saHGwOvqqvKVUo=/200x300/v2/https://resizing.flixster.com/ro8aPRpAVjgx9rLl60Kub10emD8=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzIwMTc5YjE2LWFhZWYtNDZjZC1iMTUwLTY4ZjhhYzJmNjhlZi5qcGc=',
  Syn: 'A computer security analyst working for the U.S. government finds his daily life disrupted by an alien attack. Accustomed to dealing with virtual threats, his',
  URL: 'https://www.rottentomatoes.com/m/war_of_the_worlds_2025',
  Director: 'Rich Lee',
  Distributor: 'Universal Pictures',
  Genres: 'Sci-Fi, Adventure, Drama, Mystery & Thriller',
  FullSyn: 'A computer security analyst working for the U.S. government finds his daily life disrupted by an alien attack. Accustomed to dealing with virtual threats, his struggle extends to secrets the government may be hiding.'
},

{
  id: 78,
  Title: 'Bucky Larson: Born to Be a Star',
  Score: '3%',
  Ranking: '#78',
  Pic: 'https://resizing.flixster.com/-xEDJZkh4orWA2-rrV_bUT0sz6A=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8045330_p_v8_ak.jpg',
  Syn: 'Innocent Midwesterner Bucky Larson (Nick Swardson) works in a dead-end job as a grocery bagger and has never even kissed a girl. Obviously, his life',
  URL: 'https://www.rottentomatoes.com/m/bucky_larson_born_to_be_a_star',
  Director: 'Tom Brady',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Comedy',
  FullSyn: 'Innocent Midwesterner Bucky Larson (Nick Swardson) works in a dead-end job as a grocery bagger and has never even kissed a girl. Obviously, his life is going nowhere. While watching a stag film with his buddies, he discovers that his conservative parents (Edward Herrmann, Miriam Flynn) were once porn stars. Convinced that he has found his true destiny, Bucky heads out to Hollywood to make it big in the adult-film business -- even though his qualifications for the job come up short.'
},

{
  id: 79,
  Title: 'Deal',
  Score: '3%',
  Ranking: '#79',
  Pic: 'https://resizing.flixster.com/bongfFwlGD8-Lrqd92uAoMYQKwU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p172319_p_v10_ad.jpg',
  Syn: 'Tommy Vinson (Burt Reynolds), a former cardsharp, gave up poker years ago when his wife threatened to leave him. Tommy finds a way to get',
  URL: 'https://www.rottentomatoes.com/m/1193335-deal',
  Director: 'Gil Cates Jr.',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Drama',
  FullSyn: 'Tommy Vinson (Burt Reynolds), a former cardsharp, gave up poker years ago when his wife threatened to leave him. Tommy finds a way to get back in the game when he meets Alex Stillman (Bret Harrison), an up-and-coming player who still has a lot to learn. He strikes a bargain with Alex; he will pay the expensive entry fees to major tournaments if Alex will follow Tommy\'s instructions to the letter. However, a Las Vegas call-girl (Shannon Elizabeth) soon threatens their profitable relationship.'
},

{
  id: 80,
  Title: 'The Darkness',
  Score: '3%',
  Ranking: '#80',
  Pic: 'https://resizing.flixster.com/rTcwzju7x3r6P2mxbQPQvzOjFU8=/200x300/v2/https://resizing.flixster.com/BS2IGFy3BHetz0-rZdXOf6qftOk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzgwMTljYjBiLTNjY2QtNGQ5Yy1hMzI0LTdiZmY0MWY5NjQzZC53ZWJw',
  Syn: 'Peter Taylor (Kevin Bacon), his wife Bronny and their two children return to Los Angeles after a fun-filled vacation to the Grand Canyon. Strange events',
  URL: 'https://www.rottentomatoes.com/m/the_darkness',
  Director: 'Greg McLean',
  Distributor: 'High Top Releasing',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'Peter Taylor (Kevin Bacon), his wife Bronny and their two children return to Los Angeles after a fun-filled vacation to the Grand Canyon. Strange events soon start to plague the family, including young son Michael\'s increasingly erratic behavior. The Taylors learn that Michael brought back some mysterious rocks that he discovered inside a cave. Unfortunately, something followed them home as the clan now find themselves in a battle with a supernatural force that preys on their worst fears.'
},

{
  id: 81,
  Title: 'Cool as Ice',
  Score: '3%',
  Ranking: '#81',
  Pic: 'https://resizing.flixster.com/kosXaMGMCSK-GxrwjIJIDn4csUw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13526_p_v10_ab.jpg',
  Syn: 'Johnny (Vanilla Ice) is a rebellious rapper whose ice-cold heart thaws when he sets eyes on Kristin Minter (Kristin Minter). They couldn’t be more different….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/cool_as_ice',
  Director: 'David Kellogg',
  Distributor: 'MCA/Universal Pictures [us]',
  Genres: 'Musical, Romance',
  FullSyn: 'Johnny (Vanilla Ice) is a rebellious rapper whose ice-cold heart thaws when he sets eyes on Kristin Minter (Kristin Minter). They couldn\'t be more different. She\'s a straight-A student whose biggest thrills come from horseback riding; he\'s a moody misfit who tears up the street with his yellow motorcycle. It won\'t be easy to win her heart -- especially with Kristin\'s athletic ex-boyfriend blocking the way. But, when her dad gets in trouble with gangsters, Johnny proves his worth.'
},

{
  id: 82,
  Title: 'Passion Play',
  Score: '3%',
  Ranking: '#82',
  Pic: 'https://resizing.flixster.com/s8n8__ZAGRI9aFQ9J5GoSa6yWKw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8585089_p_v8_aa.jpg',
  Syn: 'A washed-up musician (Mickey Rourke) tries to protect an enigmatic winged woman (Megan Fox) from a merciless gangster (Bill Murray) who wants her all to',
  URL: 'https://www.rottentomatoes.com/m/passion_play',
  Director: 'Mitch Glazer',
  Distributor: 'Image Entertainment',
  Genres: 'Drama, Mystery & Thriller',
  FullSyn: 'A washed-up musician (Mickey Rourke) tries to protect an enigmatic winged woman (Megan Fox) from a merciless gangster (Bill Murray) who wants her all to himself.'
},

{
  id: 83,
  Title: 'Staying Alive',
  Score: '4%',
  Ranking: '#83',
  Pic: 'https://resizing.flixster.com/ZCSFbGCAwzcu9JMFT08q-tvUL1o=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6690_p_v10_an.jpg',
  Syn: 'Six years after his glittering triumph in the disco dance contest of “Saturday Night Fever,” an older and wiser Tony Manero (John Travolta) works as',
  URL: 'https://www.rottentomatoes.com/m/staying_alive',
  Director: 'Sylvester Stallone',
  Distributor: '',
  Genres: 'Drama, Romance, Musical',
  FullSyn: 'Six years after his glittering triumph in the disco dance contest of "Saturday Night Fever," an older and wiser Tony Manero (John Travolta) works as a serious dance teacher in New York City and dreams of making it on Broadway. Manero gets his shot when his girlfriend, Jackie (Cynthia Rhodes), gets him an audition for a daring new show called "Satan\'s Alley." Manero lands a part as a backup dancer and falls back into old habits as he lusts after Broadway bad girl Laura (Finola Hughes).'
},

{
  id: 84,
  Title: 'Getting Even With Dad',
  Score: '3%',
  Ranking: '#84',
  Pic: 'https://resizing.flixster.com/ZixSw_M6nlq2fS4a9HqtpyzjE3U=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15770_p_v10_af.jpg',
  Syn: 'Con man Ray Gleason (Ted Danson) is going after one last heist — a stash of rare coins — when his estranged son, Timmy (Macaulay',
  URL: 'https://www.rottentomatoes.com/m/getting_even_with_dad',
  Director: 'Howard Deutch',
  Distributor: '',
  Genres: 'Kids & Family, Comedy',
  FullSyn: 'Con man Ray Gleason (Ted Danson) is going after one last heist -- a stash of rare coins -- when his estranged son, Timmy (Macaulay Culkin), unexpectedly shows up. Ray is too busy with his robbery to spend much time with his son, so Timmy decides to blackmail Ray into acting like a father. He hides the coins and promises to give them back only after Ray takes him to amusement parks and baseball games. All the while, Detective Theresa Walsh (Glenne Headly) is closing in on Ray.'
},

{
  id: 85,
  Title: 'McHale\'s Navy',
  Score: '4%',
  Ranking: '#85',
  Pic: 'https://resizing.flixster.com/th_PUnZfyrkFl8az2hfwUawXUmA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p19265_p_v8_ab.jpg',
  Syn: 'Shopkeeper McHale (Tom Arnold) is called back to captain the PT-73 and save a Caribbean island from annihilation.',
  URL: 'https://www.rottentomatoes.com/m/1076097-mchales_navy',
  Director: 'Bryan Spicer',
  Distributor: 'Universal PicturesMCA/Universal Pictures [us]',
  Genres: 'Comedy, Action',
  FullSyn: 'Shopkeeper McHale (Tom Arnold) is called back to captain the PT-73 and save a Caribbean island from annihilation.'
},

{
  id: 86,
  Title: 'Arsenal',
  Score: '3%',
  Ranking: '#86',
  Pic: 'https://resizing.flixster.com/PsVy-2ZFQc7Ydo_N5ZvtbF4b00Q=/200x300/v2/https://resizing.flixster.com/MUR3p0DBRDRkZSUcOgZbJ6xhbBM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzYxYTc1NDljLWVlYjctNDM4OC05MWIxLTZmMWVhODhmMWYwMy53ZWJw',
  Syn: 'The Lindel brothers, Mikey and JP, only had each other to rely on growing up. As adults, JP finds success as the owner of a',
  URL: 'https://www.rottentomatoes.com/m/arsenal_2017',
  Director: 'Steven C. Miller',
  Distributor: 'Lionsgate Premiere',
  Genres: 'Action, Mystery & Thriller',
  FullSyn: 'The Lindel brothers, Mikey and JP, only had each other to rely on growing up. As adults, JP finds success as the owner of a construction company, and Mikey becomes a small-time mobster. When Mikey is kidnapped and held for a ransom by ruthless crime boss Eddie, JP turns to the brothers\' old pal Sal, who is a plain clothes detective, for help. JP must risk everything and unleash his vengeance against King\'s relentless army of gangsters to rescue his brother.'
},

{
  id: 87,
  Title: 'Twelve',
  Score: '3%',
  Ranking: '#87',
  Pic: 'https://resizing.flixster.com/uXgrk5yeZ5450C623hGbuWGDBy4=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8102399_p_v13_ab.jpg',
  Syn: 'A high-school dropout (Chace Crawford) sells drugs to his wealthy former classmates.',
  URL: 'https://www.rottentomatoes.com/m/twelve-2008',
  Director: 'Joel Schumacher',
  Distributor: 'Hannover House',
  Genres: 'Drama',
  FullSyn: 'A high-school dropout (Chace Crawford) sells drugs to his wealthy former classmates.'
},

{
  id: 88,
  Title: 'The Toy',
  Score: '3%',
  Ranking: '#88',
  Pic: 'https://resizing.flixster.com/0f7hH5sJWQ08Yzmd6dCIhY6EE2g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6306_p_v8_aa.jpg',
  Syn: 'Unemployed journalist Jack Brown (Richard Pryor) is attempting to make ends meet as the night janitor in a ritzy department store owned by Louisiana millionaire',
  URL: 'https://www.rottentomatoes.com/m/toy',
  Director: 'Richard Donner',
  Distributor: '',
  Genres: 'Comedy',
  FullSyn: 'Unemployed journalist Jack Brown (Richard Pryor) is attempting to make ends meet as the night janitor in a ritzy department store owned by Louisiana millionaire U.S. Bates (Jackie Gleason). On his annual visit to his father\'s store, Bates\' pampered son, Eric (Scott Schwartz), is told he can choose one item in the toy department. To everyone\'s horror, he chooses Jack. Paid handsomely to spend one week with the troublesome kid, Jack soon discovers the roots of Eric\'s bad behavior.'
},

{
  id: 89,
  Title: 'Love, Weddings & Other Disasters',
  Score: '4%',
  Ranking: '#89',
  Pic: 'https://resizing.flixster.com/m1D-65TSHRWaTMUfnpvkx3rxAjk=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p19021749_p_v8_ah.jpg',
  Syn: 'A fussy celebrity caterer, a blind woman, a tour-bus guide and an inexperienced wedding planner search for love.',
  URL: 'https://www.rottentomatoes.com/m/love_weddings_and_other_disasters',
  Director: 'Dennis Dugan',
  Distributor: 'Saban Films',
  Genres: 'Romance, Comedy',
  FullSyn: 'A fussy celebrity caterer, a blind woman, a tour-bus guide and an inexperienced wedding planner search for love.'
},

{
  id: 90,
  Title: 'The Whole Ten Yards',
  Score: '4%',
  Ranking: '#90',
  Pic: 'https://resizing.flixster.com/_wf5bPU0DK24eqV6EcXvWCgoAoU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p32738_p_v8_aa.jpg',
  Syn: 'After faking his death, former killer-for-hire Jimmy “The Tulip” Tudeski (Bruce Willis) retires to Mexico with his new wife, Jill (Amanda Peet), while his ex-wife,',
  URL: 'https://www.rottentomatoes.com/m/whole_ten_yards',
  Director: 'Howard Deutch',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Comedy',
  FullSyn: 'After faking his death, former killer-for-hire Jimmy "The Tulip" Tudeski (Bruce Willis) retires to Mexico with his new wife, Jill (Amanda Peet), while his ex-wife, Cynthia (Natasha Henstridge), settles down in California with Nicholas "Oz" Oseransky (Matthew Perry), Jimmy\'s old neighbor. The peaceful lives of both couples are interrupted, however, when Gogolak (Kevin Pollak), a member of the Hungarian Mafia and a former associate of Jimmy\'s, seeks revenge by kidnapping Cynthia.'
},

{
  id: 91,
  Title: 'Serving Sara',
  Score: '4%',
  Ranking: '#91',
  Pic: 'https://resizing.flixster.com/clljWDvlojKIw-4TRs48afBeeUw=/200x300/v2/https://resizing.flixster.com/KyKKtFuglP1DP5sfBEcBTNKRPdc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2ZiYzFiOWRmLTFiYjMtNGRhMi04MGNhLTY5Y2I5NWMxM2VjOC53ZWJw',
  Syn: 'When Sara (Elizabeth Hurley) is served divorce papers while she is in New York, she is stunned. Not about to lose the fortune she amassed',
  URL: 'https://www.rottentomatoes.com/m/serving_sara',
  Director: 'Reginald Hudlin',
  Distributor: 'Paramount Pictures',
  Genres: 'Comedy, Romance, Drama',
  FullSyn: 'When Sara (Elizabeth Hurley) is served divorce papers while she is in New York, she is stunned. Not about to lose the fortune she amassed with her self-serving Texan husband, she makes an offer to her process server, Joe (Matthew Perry), that sets them off on a wild trip across the country.'
},

{
  id: 92,
  Title: 'Bless the Child',
  Score: '4%',
  Ranking: '#92',
  Pic: 'https://resizing.flixster.com/85jZtvLycSz3VIuJG4dMZzQdzGk=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p25962_p_v12_ab.jpg',
  Syn: 'When Maggie’s sister Jenna saddles her with an autistic newborn named Cody she touches Maggie’s heart and becomes the daughter she has always longed for….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/bless_the_child',
  Director: 'Chuck Russell',
  Distributor: 'Icon Entertainment InternationalParamount Pictures',
  Genres: 'Mystery & Thriller',
  FullSyn: 'When Maggie\'s sister Jenna saddles her with an autistic newborn named Cody she touches Maggie\'s heart and becomes the daughter she has always longed for. But six years later Jenna suddenly re-enters her life and, with her mysterious new husband, Eric Stark, abducts Cody. Despite the fact that Maggie has no legal rights to Cody, FBI agent John Travis takes up her cause when he realizes that Cody shares the same birthdate as several other recently missing children.'
},

{
  id: 93,
  Title: 'August Big Bad TEST film',
  Score: '4%',
  Ranking: '#93',
  Pic: 'https://resizing.flixster.com/K9443Hxb8K6xKZYDM0660Nv5m0Y=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8158072_p_v10_aa.jpg',
  Syn: 'Becca, an angst-ridden teenager, is torn between two supernatural suitors: vampire Edward and werewolf Jacob. However, she must find a way to evade her controlling',
  URL: 'https://www.rottentomatoes.com/m/august_big_bad_test_film',
  Director: '',
  Distributor: '',
  Genres: '',
  FullSyn: 'Becca, an angst-ridden teenager, is torn between two supernatural suitors: vampire Edward and werewolf Jacob. However, she must find a way to evade her controlling'
},

{
  id: 94,
  Title: 'Code Name: The Cleaner',
  Score: '4%',
  Ranking: '#94',
  Pic: 'https://resizing.flixster.com/K8obKqJ5u_4rV8N9XyK0_hMnyDA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p159766_p_v13_ae.jpg',
  Syn: 'When Jake (Cedric the Entertainer) awakes one morning in a strange hotel room, he finds himself in a bit of a predicament; there’s a corpse',
  URL: 'https://www.rottentomatoes.com/m/code_name_the_cleaner',
  Director: 'Les Mayfield',
  Distributor: 'New Line Cinema',
  Genres: 'Comedy, Action',
  FullSyn: 'When Jake (Cedric the Entertainer) awakes one morning in a strange hotel room, he finds himself in a bit of a predicament; there\'s a corpse in his bed and a briefcase full of cash. Not only that, but he cannot remember who he is or how he got there. He meets Gina (Lucy Liu), a waitress, who tells him he is a janitor at a video-game company and that she is a girlfriend. But Jake believes he is an undercover agent for the CIA, and he tries to figure out the truth.'
},

{
  id: 95,
  Title: 'Flatliners',
  Score: '4%',
  Ranking: '#95',
  Pic: 'https://resizing.flixster.com/m0O_fV-1Vh_ZBXfUCo_eJT5YWcg=/200x300/v2/https://resizing.flixster.com/y4Z57rkSjTrsp7lN2mnjwVJO6b0=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzY3MzBjMDA5LTAwZTEtNDA3NS05MDBhLTFkYzQ2M2M0ZTEwOS53ZWJw',
  Syn: 'Five medical students embark on a daring and dangerous experiment to gain insight into the mystery of what lies beyond the confines of life. The',
  URL: 'https://www.rottentomatoes.com/m/flatliners_2017',
  Director: 'Niels Arden Oplev',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Mystery & Thriller, Sci-Fi',
  FullSyn: 'Five medical students embark on a daring and dangerous experiment to gain insight into the mystery of what lies beyond the confines of life. The bold adventure begins when they trigger near-death experiences by stopping their hearts for short periods of time. As their trials become more perilous, each must confront the sins from their past while facing the paranormal consequences of journeying to the other side.'
},

{
  id: 96,
  Title: 'Speed 2: Cruise Control',
  Score: '4%',
  Ranking: '#96',
  Pic: 'https://resizing.flixster.com/OIVLqxfbHXSAVD6I8n6-CMwKIcA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p19492_p_v8_ak.jpg',
  Syn: 'Annie is looking forward to a Caribbean cruise with her cop boyfriend, Alex, who purchased the tickets to make up for lying about working on',
  URL: 'https://www.rottentomatoes.com/m/speed_2_cruise_control',
  Director: 'Jan de Bont',
  Distributor: '',
  Genres: 'Action',
  FullSyn: 'Annie is looking forward to a Caribbean cruise with her cop boyfriend, Alex, who purchased the tickets to make up for lying about working on the SWAT team. Their trip turns dangerous, however, when an explosion disables the ship\'s communication system, and it becomes clear that the vessel is under someone else\'s control. Alex and Annie must fight for survival as they discover that John Geiger, a crazed passenger, is behind the chaos.'
},

{
  id: 97,
  Title: 'The Covenant',
  Score: '4%',
  Ranking: '#97',
  Pic: 'https://resizing.flixster.com/2tw2QVD_91kGUI5I8owHfoLy9NI=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p161451_p_v10_ba.jpg',
  Syn: 'In the 17th century, five families with supernatural powers make a pact of silence. Eventually one power-hungry family is banished. The descendants of those four',
  URL: 'https://www.rottentomatoes.com/m/covenant',
  Director: 'Renny Harlin',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'In the 17th century, five families with supernatural powers make a pact of silence. Eventually one power-hungry family is banished. The descendants of those four remaining families are heirs to tremendous power. Known as the Sons of Ipswich, the boys attend elite Spencer Academy. When a student there is found dead after a party, unraveling secrets threaten to shatter the pact that has protected the boys\' families for centuries.'
},

{
  id: 98,
  Title: 'The Fog',
  Score: '4%',
  Ranking: '#98',
  Pic: 'https://resizing.flixster.com/O0CBHFwm_LTd9ic_wYi-Ycs0wYo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p89604_p_v10_ae.jpg',
  Syn: 'The prosperous town of Antonio Bay, Ore., is born in blood, as the town’s founders get their money by murdering a colony of lepers. But',
  URL: 'https://www.rottentomatoes.com/m/fog',
  Director: 'Rupert Wainwright',
  Distributor: 'Sony Pictures Classics',
  Genres: 'Horror, Mystery & Thriller',
  FullSyn: 'The prosperous town of Antonio Bay, Ore., is born in blood, as the town\'s founders get their money by murdering a colony of lepers. But the truth of what they did is concealed from subsequent generations. More than 100 years later, Elizabeth Williams (Maggie Grace), whose family lives in Antonio Bay, returns just as a statue in tribute to the founders is to be unveiled. When a mysterious fog rolls in, Elizabeth and her boyfriend (Tom Welling) soon discover it has vengeful supernatural powers.'
},

{
  id: 99,
  Title: 'Material Girls',
  Score: '4%',
  Ranking: '#99',
  Pic: 'https://resizing.flixster.com/B_I8EGN3HrzSC2FtPi-IRRIQ4RM=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p161943_p_v13_af.jpg',
  Syn: 'Two sibling cosmetics heiresses (Hilary Duff, Haylie Duff) must grow up quickly when a company scandal leaves them penniless. Though it is tempting to follow',
  URL: 'https://www.rottentomatoes.com/m/material_girls',
  Director: 'Martha Coolidge',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Comedy, Drama',
  FullSyn: 'Two sibling cosmetics heiresses (Hilary Duff, Haylie Duff) must grow up quickly when a company scandal leaves them penniless. Though it is tempting to follow the advice of their board of directors and sell out to their biggest competitor, the gals decide to take matters into their own hands and save the company that their father built from scratch.'
},

{
  id: 100,
  Title: 'A Little Bit of Heaven',
  Score: '4%',
  Ranking: '#100',
  Pic: 'https://resizing.flixster.com/VLAqgx-JxZVTybLVfP9z6upIKSo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8520872_p_v11_ak.jpg',
  Syn: 'New Orleans ad executive Marley Corbett (Kate Hudson) is a free-spirited woman who embraces her easy sexuality, shuns commitment, and gains support and strength from',
  URL: 'https://www.rottentomatoes.com/m/a_little_bit_of_heaven_2011',
  Director: 'Nicole Kassell',
  Distributor: 'Millennium Films',
  Genres: 'Comedy, Drama, Romance',
  FullSyn: 'New Orleans ad executive Marley Corbett (Kate Hudson) is a free-spirited woman who embraces her easy sexuality, shuns commitment, and gains support and strength from a close circle of friends. Then Marley learns she has terminal colon cancer. Despite her determination not to be tied down in a serious relationship, Marley finds herself falling in love with her handsome doctor (Gael García Bernal), even as her health slowly deteriorates.'
},


]

for (const movie of movieList) {
  run(
    `INSERT INTO movies (id, Title, Score, Ranking, Pic, Syn, URL, Director, Distributor, Genres, FullSyn)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    movie.id,
    movie.Title,
    movie.Score,
    movie.Ranking,
    movie.Pic,
    JSON.stringify(movie.Syn),
    movie.URL,
    movie.Director,
    movie.Distributor,
    movie.Genres,
    JSON.stringify(movie.FullSyn)
  );
}

console.log("Successfully added 100 movies!");
console.log(rows("SELECT Ranking, Title FROM movies"));

db.close();
