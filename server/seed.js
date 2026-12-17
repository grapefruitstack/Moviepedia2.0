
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
  Ranking: '1',
  Pic: 'https://resizing.flixster.com/oWoGf_Xs3Keu4XDcxUrhPuxUgbs=/200x300/v2/https://resizing.flixster.com/aUVRq66M_1QdDCqlMaBJZKpp2ds=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzQwN2IzNWVjLWZkODQtNDgxYS04Y2MxLTQ4Y2M3YWQ3MmI2Mi5wbmc=',
  Syn: 'Synopsis: When Tom and Jerry are transported through time to a distant era, they must work together to find a way back home.',
  URL: 'https://www.rottentomatoes.com/m/tom_and_jerry_forbidden_compass',
  Director: 'Gang Zhang',
  Distributor: 'Viva Pictures',
  Genres: 'Kids & Family, Comedy, Adventure, Animation'
},

{
  id: 2,
  Title: 'Ballistic: Ecks vs. Sever',
  Score: '0%',
  Ranking: '2',
  Pic: 'https://resizing.flixster.com/WuzqyFnFdJjlW1ngJoftKpofT1I=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p29930_p_v8_al.jpg',
  Syn: 'Synopsis: Haunted by the mysterious death of his wife, Jeremiah Ecks (Antonio Banderas) has become a recluse, but the former FBI manhunter is blackmailed back into…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/ballistic_ecks_vs_sever',
  Director: 'Wych Kaosayananda',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Action'
},

{
  id: 3,
  Title: 'One Missed Call',
  Score: '0%',
  Ranking: '3',
  Pic: 'https://resizing.flixster.com/_p3YVwdkxpqmeAf0YRbZaDvBuuo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p166242_p_v10_aa.jpg',
  Syn: 'Synopsis: When Beth Raymond (Shannyn Sossamon) witnesses the deaths of two friends, she knows there is more at work than just a tragic coincidence; days before…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/one_missed_call',
  Director: 'Éric Valette',
  Distributor: 'Warner Bros.',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 4,
  Title: 'Left Behind',
  Score: '0%',
  Ranking: '4',
  Pic: 'https://resizing.flixster.com/V7PrMu0JckTdMzdj7UAb4sPFcYo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10818644_p_v8_ac.jpg',
  Syn: 'Synopsis: The entire planet is thrown into mayhem when millions of people disappear without a trace — all that remains are their clothes and belongings. Unmanned…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/left_behind_2014',
  Director: 'Vic Armstrong',
  Distributor: 'Freestyle Releasing',
  Genres: 'Action, Mystery & Thriller, Sci-Fi'
},

{
  id: 5,
  Title: 'A Thousand Words',
  Score: '0%',
  Ranking: '5',
  Pic: 'https://resizing.flixster.com/dzpegFlueWH6ng8sG8ETBuIq4AY=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8786129_p_v13_ak.jpg',
  Syn: 'Synopsis: Jack McCall (Eddie Murphy) is a selfish literary agent whose fast-talking ways allow him to close any deal. His next target is New Age guru…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/a_thousand_words',
  Director: 'Brian Robbins',
  Distributor: 'Paramount Pictures',
  Genres: 'Comedy'
},

{
  id: 6,
  Title: 'Gotti',
  Score: '0%',
  Ranking: '6',
  Pic: 'https://resizing.flixster.com/UuyEb_UhLDL1g9YiaYOK5xYkxkM=/200x300/v2/https://resizing.flixster.com/x_icUASKzH-QK24RR8MtJiX3bTM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2JiYTQwMzNlLTVkMzctNDQ0OC04MDAwLTIzMGY0OGQyMzViNS53ZWJw',
  Syn: 'Synopsis: Raised on the streets of New York, young John Gotti found his way into the Gambino crime family, eventually having the boss removed and becoming…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/gotti_2018',
  Director: 'Kevin Connolly',
  Distributor: 'Vertical Entertainment',
  Genres: 'Crime, Drama, Biography'
},

{
  id: 7,
  Title: 'Pinocchio',
  Score: '0%',
  Ranking: '7',
  Pic: 'https://resizing.flixster.com/QTZyGVtpJzqNfBqAEYloUUzskHU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30976_p_v8_ab.jpg',
  Syn: 'Synopsis: A woodcarver creates a puppet (Roberto Benigni) that longs to become a real boy.',
  URL: 'https://www.rottentomatoes.com/m/pinocchio',
  Director: 'Roberto Benigni',
  Distributor: 'Miramax Films',
  Genres: 'Kids & Family, Fantasy, Comedy, Drama'
},

{
  id: 8,
  Title: 'SuperBabies: Baby Geniuses 2',
  Score: '0%',
  Ranking: '8',
  Pic: 'https://resizing.flixster.com/Ois4e1h2IEH01PVeojQ_nsHLNpg=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p34787_v_v8_aa.jpg',
  Syn: 'Synopsis: Toddlers use their special abilities to stop a media mogul (Jon Voight) from altering the minds of children.',
  URL: 'https://www.rottentomatoes.com/m/super_babies_baby_geniuses_2',
  Director: 'Bob Clark',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Kids & Family, Comedy'
},

{
  id: 9,
  Title: 'Gold Diggers',
  Score: '0%',
  Ranking: '9',
  Pic: 'https://resizing.flixster.com/C_hsu_r2PGqDvsBbZ3sC6uW9LSE=/200x300/v2/https://resizing.flixster.com/3ruNL59GPz_yx5SPhDlgSD4ouTc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzQwOTBlY2JiLTBmYzUtNGY1MS1iMGI3LWM4NDVlMWNiOTI5Yy5qcGc=',
  Syn: 'Synopsis: Calvin (Will Friedle) and Leonard (Chris Owen), two broke losers, are arrested for trying to rob rich old sisters Doris (Louise Lasser) and Betty (Renee…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/gold_diggers',
  Director: 'Gary Preisler',
  Distributor: 'Lady Killers Productions LLC',
  Genres: 'Comedy'
},

{
  id: 10,
  Title: 'The Last Days of American Crime',
  Score: '0%',
  Ranking: '10',
  Pic: 'https://resizing.flixster.com/lWj-RIijBj8vUsggHvpoP6sP8os=/200x300/v2/https://resizing.flixster.com/kjtIiIeM0sgjOG7gehE2EKrEuIo=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2I1MDQ3YjRjLWQ5NTktNGE5ZC05Y2VlLTcwY2QwMzcyZDVlMy53ZWJw',
  Syn: 'Synopsis: Two men and a woman plan the heist of the century before a government-broadcast signal wipes out crime forever.',
  URL: 'https://www.rottentomatoes.com/m/the_last_days_of_american_crime',
  Director: 'Olivier Megaton',
  Distributor: '',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 11,
  Title: 'The Ridiculous 6',
  Score: '0%',
  Ranking: '11',
  Pic: 'https://resizing.flixster.com/2u3x9HF28oL3JZGMRtGflL-ovkY=/200x300/v2/https://resizing.flixster.com/KAuyLCbrd2-P9DLdKUhA5vE5dCw=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzM0OTkyYjdhLTY1N2UtNDMyZS1iOGFjLTg3ZjRhMzdiYTYyMC53ZWJw',
  Syn: 'Synopsis: White Knife, an orphan raised by Native Americans, discovers that five outlaws are actually his half-brothers. Together, they set out to save their wayward father.',
  URL: 'https://www.rottentomatoes.com/m/the_ridiculous_6',
  Director: 'Frank Coraci',
  Distributor: '',
  Genres: 'Comedy, Western'
},

{
  id: 12,
  Title: 'Dark Crimes',
  Score: '0%',
  Ranking: '12',
  Pic: 'https://resizing.flixster.com/CJjQpgwsxjwCNsH1SvsxSpYB_LY=/200x300/v2/https://resizing.flixster.com/SP7Aro7NK05UeVF6uTSVmJfamKk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzM3NjQ5OTBkLTQ1NTctNGM5OS1iODk0LTY4NWY2YTQ3ODVlYy53ZWJw',
  Syn: 'Synopsis: A hard-boiled detective becomes suspicious of an author when the incidents described in his hit novel resemble the inner-workings of an unsolved murder.',
  URL: 'https://www.rottentomatoes.com/m/dark_crimes',
  Director: 'Alexandros Avranas',
  Distributor: 'Saban Films',
  Genres: 'Crime, Drama, Mystery & Thriller'
},

{
  id: 13,
  Title: 'Stratton',
  Score: '0%',
  Ranking: '13',
  Pic: 'https://resizing.flixster.com/Gmlw1KuJ2RDlHht5nwclMtDzn8o=/200x300/v2/https://resizing.flixster.com/Ca6fuDVobJaJhYyfA45eky2lLAo=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzA0NGE3Y2JiLWNmOWMtNDU3YS05ZmE1LTI5YmVkYzc0ZmMxZS53ZWJw',
  Syn: 'Synopsis: After the death of his American counterpart, an MI6 agent and his team must race against time to stop a madman from unleashing stolen chemical…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/stratton',
  Director: 'Simon West',
  Distributor: 'Momentum Pictures',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 14,
  Title: 'London Fields',
  Score: '0%',
  Ranking: '14',
  Pic: 'https://resizing.flixster.com/TAiCwOqq9eQuiNPNJFSubxKaKp8=/200x300/v2/https://resizing.flixster.com/hHnQAU8v6Ev86Dmz-_Xa_aWeaPs=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2Q5YjhkODhlLTQwZmYtNDliZC1hZTEyLWM2YmVlZTgwNzlkZS53ZWJw',
  Syn: 'Synopsis: Clairvoyant femme fatale Nicola Six has been living with a dark premonition of her impending death by murder. She begins a tangled love affair with…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/london_fields',
  Director: 'Mathew Cullen',
  Distributor: 'GVN Releasing',
  Genres: 'Mystery & Thriller'
},

{
  id: 15,
  Title: 'The Nutcracker',
  Score: '0%',
  Ranking: '15',
  Pic: 'https://resizing.flixster.com/0vkOultfvcDAAUpRvz0igA5RHQE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8291726_p_v8_ak.jpg',
  Syn: 'Synopsis: Christmas in Vienna is a dull affair for 9-year-old Mary (Elle Fanning), until her beloved Uncle Albert (Nathan Lane) arrives and gives her a special…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/the_nutcracker_2010',
  Director: 'Andrey Konchalovskiy',
  Distributor: 'Freestyle Releasing',
  Genres: 'Holiday, Musical, Fantasy'
},

{
  id: 16,
  Title: 'Return to the Blue Lagoon',
  Score: '0%',
  Ranking: '16',
  Pic: 'https://resizing.flixster.com/rIx8-vL9NuMFDMQtzhwXTr_RWOE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8443_p_v8_as.jpg',
  Syn: 'Synopsis: When widow Sarah Hargrave washes ashore on a tropical island with her daughter and adopted son, she learns how to survive and raise the two…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/return_to_the_blue_lagoon',
  Director: 'William Graham',
  Distributor: '',
  Genres: 'Romance'
},

{
  id: 17,
  Title: 'Wagons East!',
  Score: '0%',
  Ranking: '17',
  Pic: 'https://resizing.flixster.com/60sNwB-_Jqfbp14aHeITjJq0XXA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15946_p_v8_aa.jpg',
  Syn: 'Synopsis: When a group of dissatisfied settlers decides they’ve had enough of the Wild West, they hire James Harlow, an alcoholic wagon master, to take them…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/wagons_east',
  Director: 'Peter Markle',
  Distributor: '',
  Genres: 'Comedy, Western'
},

{
  id: 18,
  Title: 'Problem Child',
  Score: '3%',
  Ranking: '18',
  Pic: 'https://resizing.flixster.com/9nOpOgDVJw60XOrtqdCfZhzt81s=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12251_p_v8_ak.jpg',
  Syn: 'Synopsis: Ben is a good-hearted guy who’s always wanted a son of his own, but so far he and his wife have had no success. The…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/problem_child',
  Director: 'Dennis Dugan',
  Distributor: '',
  Genres: 'Comedy'
},

{
  id: 19,
  Title: 'Cabin Fever',
  Score: '0%',
  Ranking: '19',
  Pic: 'https://resizing.flixster.com/hJfgvxuqaGJhe_5hKQWK9PX2Ozw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p12462566_p_v8_ab.jpg',
  Syn: 'Synopsis: Fresh out of college, five friends (Nadine Crocker, Matthew Daddario, Samuel Davis) face the horrors of a flesh-eating virus while staying at a remote cabin.',
  URL: 'https://www.rottentomatoes.com/m/cabin_fever_2016',
  Director: 'Travis Zariwny',
  Distributor: 'IFC Films',
  Genres: 'Horror'
},

{
  id: 20,
  Title: '3 Strikes',
  Score: '0%',
  Ranking: '20',
  Pic: 'https://resizing.flixster.com/mqlY1BIRl-fHBJeN_TzA0dhKH5g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24948_v_v8_aa.jpg',
  Syn: 'Synopsis: Rob Douglas (Brian Hooks) is just released from jail. The state adopts a “3 strikes” rule for felons that involves serious penalties. Hooks has 2…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/3_strikes',
  Director: 'DJ Pooh',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Comedy'
},

{
  id: 21,
  Title: 'The Disappointments Room',
  Score: '0%',
  Ranking: '21',
  Pic: 'https://resizing.flixster.com/ihQ6qmE4rIqBzYVibUvV93ONU40=/200x300/v2/https://resizing.flixster.com/v8kMk3r7kxJHsAFalev0AE0V1B8=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2VmN2NjMmFjLTY2MmMtNGVhNS1iYjIzLTZhNWUwMjY3ZDU4Ni53ZWJw',
  Syn: 'Synopsis: Dana (Kate Beckinsale), her husband David and their 5-year-old son Lucas start a new life after moving from the hustle and bustle of Brooklyn, N.Y.,…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/the_disappointments_room',
  Director: 'D.J. Caruso',
  Distributor: 'Relativity EuropaCorp Distribution',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 22,
  Title: 'Redline',
  Score: '0%',
  Ranking: '22',
  Pic: 'https://resizing.flixster.com/HrLvuAdrmzO7Bi3h_aDvwgVXr7g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p166356_p_v8_ak.jpg',
  Syn: 'Synopsis: Beautiful auto mechanic and aspiring singer Natasha gets a gig illegally racing flashy sports cars for wealthy music producer Infamous, who bets big money on…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/redline',
  Director: 'Andy Cheng',
  Distributor: 'Chicago Releasing',
  Genres: 'Action'
},

{
  id: 23,
  Title: 'Look Who\'s Talking Now',
  Score: '0%',
  Ranking: '23',
  Pic: 'https://resizing.flixster.com/HyFNg4zd70jjQNl3QpwrqeLOw_0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15173_p_v8_aa.jpg',
  Syn: 'Synopsis: James (John Travolta) and Mollie Ubriacco (Kirstie Alley) are expanding the family again, this time with Rocks the mutt (Danny DeVito) and Daphne the poodle…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/look_whos_talking_now',
  Director: 'Tom Ropelewski',
  Distributor: '',
  Genres: 'Comedy'
},

{
  id: 24,
  Title: 'Highlander II: The Quickening',
  Score: '0%',
  Ranking: '24',
  Pic: 'https://resizing.flixster.com/Ck7pBqsNzgypC1DmENZP8wy06BY=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13051_p_v8_ah.jpg',
  Syn: 'Synopsis: In this sci-fi/fantasy sequel, Connor MacLeod (Christopher Lambert) has become an elderly man after losing his immortality. Living in a bleak future where the world…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/highlander_2_the_quickening',
  Director: 'Russell Mulcahy',
  Distributor: '',
  Genres: 'Fantasy, Adventure'
},

{
  id: 25,
  Title: 'Armor',
  Score: '0%',
  Ranking: '25',
  Pic: 'https://resizing.flixster.com/cSoKHRej7JhkoCn7nHtxxu6wF1g=/200x300/v2/https://resizing.flixster.com/sztYWQ9vBo1gd_Jqi6W_oSXRg_o=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzA1MDc1NGZiLWI5NDQtNDYyMy04M2Y0LTlhMzBiZWE4MzE2ZS5qcGc=',
  Syn: 'Synopsis: Academy Award Nominee Sylvester Stallone and Jason Patric star in an action-packed thriller about the lengths one man will go to save what’s left of…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/armor',
  Director: 'Justin Routt',
  Distributor: 'Lionsgate',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 26,
  Title: 'Homecoming',
  Score: '0%',
  Ranking: '26',
  Pic: 'https://resizing.flixster.com/aSVI4yKiTDmmnEB0KOSqFd81N4Q=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p3574295_p_v13_aw.jpg',
  Syn: 'Synopsis: A jealous woman (Mischa Barton) plots revenge after her former beau (Matt Long) returns to their hometown with a pretty new girlfriend (Jessica Stroup).',
  URL: 'https://www.rottentomatoes.com/m/1213377-homecoming',
  Director: 'Morgan J. Freeman',
  Distributor: '',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 27,
  Title: 'Bolero',
  Score: '0%',
  Ranking: '27',
  Pic: 'https://resizing.flixster.com/sXKtT3A9YD14OOF5DwU1k7CsUiU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8438_p_v10_ab.jpg',
  Syn: 'Synopsis: A 1920s English heiress (Bo Derek) seeks ecstasy with a sheik in Morocco and a bullfighter (Andrea Occhipinti) in Spain.',
  URL: 'https://www.rottentomatoes.com/m/bolero_1984',
  Director: 'John Derek',
  Distributor: '',
  Genres: 'Drama'
},

{
  id: 28,
  Title: 'Beneath the Darkness',
  Score: '0%',
  Ranking: '28',
  Pic: 'https://resizing.flixster.com/6_wxhgu-nP89YVkti6WQ3r7hzgk=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8968443_p_v13_ag.jpg',
  Syn: 'Synopsis: Teenagers discover a terrible secret when they break into the home of a mortician whose wife died two years earlier.',
  URL: 'https://www.rottentomatoes.com/m/beneath_the_darkness',
  Director: 'Martin Guigui',
  Distributor: 'Image Entertainment',
  Genres: 'Mystery & Thriller'
},

{
  id: 29,
  Title: 'Precious Cargo',
  Score: '0%',
  Ranking: '29',
  Pic: 'https://resizing.flixster.com/dcVcd3t8msgGJs17JkiZ6Ek4_JY=/200x300/v2/https://resizing.flixster.com/e_p0su5kVpUDaxw0kaR1RH4W4Ss=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzc3ZDdiNDdjLWFkMzYtNDMzOS1iZTZiLWIwNDYzOTVmM2Y0MC53ZWJw',
  Syn: 'Synopsis: To get back in the good graces of her murderous boss (Bruce Willis), a seductive thief (Claire Forlani) recruits an ex-lover (Mark-Paul Gosselaar) to steal…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/precious_cargo_2016',
  Director: 'Max Adams',
  Distributor: 'Lionsgate Premiere',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 30,
  Title: 'Merci Docteur Rey',
  Score: '0%',
  Ranking: '30',
  Pic: 'https://resizing.flixster.com/gMDwMYmrC8k2DiVupRcthSf0x9g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p85309_v_v11_ab.jpg',
  Syn: 'Synopsis: A gay man tells a woman impersonating a psychiatrist that he witnessed a murder.',
  URL: 'https://www.rottentomatoes.com/m/merci_docteur_rey',
  Director: 'Andrew Litvack',
  Distributor: 'here! Films',
  Genres: 'Comedy, LGBTQ+'
},

{
  id: 31,
  Title: 'Max Steel',
  Score: '0%',
  Ranking: '31',
  Pic: 'https://resizing.flixster.com/5NSA0AlsWOTYS1IYsJtlQ1U03a0=/200x300/v2/https://resizing.flixster.com/O0jh0UW1xgkcgsgCk5DsYAWXMno=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2QyY2RmYzRlLThmY2ItNDJiMi05NTBmLWRkOTU0NjI2YzhhYi53ZWJw',
  Syn: 'Synopsis: Teenager Max McGrath (Ben Winchell) discovers that his body can generate the most powerful energy in the universe. Steel (Josh Brener) is a funny, slightly…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/max_steel',
  Director: 'Stewart Hendler',
  Distributor: 'Open Road',
  Genres: 'Sci-Fi, Adventure, Action, Fantasy'
},

{
  id: 32,
  Title: 'Killing Me Softly',
  Score: '0%',
  Ranking: '32',
  Pic: 'https://resizing.flixster.com/GMCUSb1mtAHWfGN2NvtOq7e36Gg=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30742_p_v13_ai.jpg',
  Syn: 'Synopsis: A young American in London begins a passionate and kinky affair with a handsome stranger who may be a killer.',
  URL: 'https://www.rottentomatoes.com/m/killing_me_softly',
  Director: 'Chen Kaige',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Mystery & Thriller, Romance'
},

{
  id: 33,
  Title: 'Stolen',
  Score: '0%',
  Ranking: '33',
  Pic: 'https://resizing.flixster.com/miaVtJK-NyNwgooSQSVDcvqpXCg=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p7883425_p_v10_ac.jpg',
  Syn: 'Synopsis: A detective C1 becomes obsessed with solving a child’s 50-year-old murder, uncovering striking similarities between the case and his son’s disappearance.',
  URL: 'https://www.rottentomatoes.com/m/10012207-stolen',
  Director: 'Anders Anderson',
  Distributor: 'IFC Films',
  Genres: 'Mystery & Thriller'
},

{
  id: 34,
  Title: 'Transylmania',
  Score: '0%',
  Ranking: '34',
  Pic: 'https://resizing.flixster.com/lnUlD32reiGzF-oIGQ_06Ec2IK0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p7915414_p_v13_ab.jpg',
  Syn: 'Synopsis: College students arrive at a Romanian castle for a semester abroad, unaware that the place is infested with vampires.',
  URL: 'https://www.rottentomatoes.com/m/transylmania',
  Director: 'David Hillenbrand, Scott Hillenbrand',
  Distributor: 'Full Circle Releasing',
  Genres: 'Comedy'
},

{
  id: 35,
  Title: 'John Henry',
  Score: '0%',
  Ranking: '35',
  Pic: 'https://resizing.flixster.com/RqKW9IMe35MAkGhA3a2MMjHnLis=/200x300/v2/https://resizing.flixster.com/SnVh9qK0IcXdhWwXn0NaHzSbbmI=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzUxNGI4ZTZkLWM5YzktNGU5ZC05YTJkLTNjZWU5NTI1MmYzMS53ZWJw',
  Syn: 'Synopsis: A quiet man with a violent past has his life changed when an immigrant girl who is on the run from gang violence in South…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/john_henry_2020',
  Director: 'William Forbes',
  Distributor: '',
  Genres: 'Drama, Mystery & Thriller'
},

{
  id: 36,
  Title: 'Dark Tide',
  Score: '0%',
  Ranking: '36',
  Pic: 'https://resizing.flixster.com/Tb4vI5S3vK-FcTmYvQaetXspPpQ=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9052169_p_v10_aa.jpg',
  Syn: 'Synopsis: A traumatized shark expert (Halle Berry) must battle her own fears to lead a thrill-seeking businessman on a dive into a dangerous section of water…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/dark_tide_2011',
  Director: 'John Stockwell',
  Distributor: 'Wrekin Hill Ent.',
  Genres: 'Adventure, Mystery & Thriller, Drama'
},

{
  id: 37,
  Title: 'Hard Kill',
  Score: '0%',
  Ranking: '37',
  Pic: 'https://resizing.flixster.com/A4Tgm7_h9BTgyfJzTG2JVeBWnLQ=/200x300/v2/https://resizing.flixster.com/YIChSoBUDeTLhe-ilsCW9I96gUU=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzgwY2I1Yzg5LWJiNGQtNDliMy1hODQ5LWM2MTIzOWM0NzJjNS53ZWJw',
  Syn: 'Synopsis: Mercenaries race against the clock to stop a madman from using a computer program to wreak havoc around the globe.',
  URL: 'https://www.rottentomatoes.com/m/hard_kill',
  Director: 'Matt Eskandari',
  Distributor: '',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 38,
  Title: 'Folks!',
  Score: '0%',
  Ranking: '38',
  Pic: 'https://resizing.flixster.com/SOECDaize1OP5BCOI0wtm_H4e9c=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13983_v_v8_aa.jpg',
  Syn: 'Synopsis: When Jon (Tom Selleck), a well-heeled professional, visits his mother, Mildred (Anne Jackson), in the hospital, he’s unaware of how chaotic his life will soon…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/folks',
  Director: 'Ted Kotcheff',
  Distributor: '',
  Genres: 'Comedy'
},

{
  id: 39,
  Title: 'Alarum',
  Score: '0%',
  Ranking: '39',
  Pic: 'https://resizing.flixster.com/6KNcPGLwut5rfwHZ4mu6PnA6IZM=/200x300/v2/https://resizing.flixster.com/0dr2Dvwo0V6AnmkezEakwOWIw3E=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzM5YWRmMzVkLTg5NWItNDhiMy05NGEzLWFmY2EzYjhiNGIxMy5qcGc=',
  Syn: 'Synopsis: Academy Award® nominee Sylvester Stallone, Scott Eastwood, Mike Colter, and Willa Fitzgerald star in this explosive action-thriller about two married spies caught in the crosshairs…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/alarum',
  Director: 'Michael Polish',
  Distributor: 'Lionsgate',
  Genres: 'Action, Mystery & Thriller, Crime'
},

{
  id: 40,
  Title: 'Police Academy 4: Citizens on Patrol',
  Score: '0%',
  Ranking: '40',
  Pic: 'https://resizing.flixster.com/govBktReay60XEpuP-6aU300Yxs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9902_p_v8_ab.jpg',
  Syn: 'Synopsis: Feeling that his squad is not up to snuff, a police commander comes up with an unorthodox plan to hire everyday citizens to work alongside…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/police_academy_4_citizens_on_patrol',
  Director: 'Jim Drake',
  Distributor: '',
  Genres: 'Comedy'
},

{
  id: 41,
  Title: 'The Queen\'s Corgi',
  Score: '0%',
  Ranking: '41',
  Pic: 'https://resizing.flixster.com/orKJXUsZ-lAXJIW9PmyFP4EuAw8=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p16953453_p_v13_aa.jpg',
  Syn: 'Synopsis: When the queen’s favorite dog, Rex, becomes lost, he must make new friends and embrace new adventures to find his way back to the palace.',
  URL: 'https://www.rottentomatoes.com/m/the_queens_corgi',
  Director: 'Vincent Kesteloot, Ben Stassen',
  Distributor: '',
  Genres: 'Kids & Family, Comedy, Animation'
},

{
  id: 42,
  Title: 'Simon Sez',
  Score: '0%',
  Ranking: '42',
  Pic: 'https://resizing.flixster.com/4Q5bW0PBvkEoZMXuqHgOPzCZpGs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p23983_p_v8_aa.jpg',
  Syn: 'Synopsis: Interpol agent Simon (Dennis Rodman) is gathering information about the weapons trade on the French Riviera and trying to pinpoint the man at its center….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/simon_sez',
  Director: 'Kevin Alyn Elders',
  Distributor: 'Independent Artists',
  Genres: 'Action, Comedy'
},

{
  id: 43,
  Title: 'Alone in the Dark',
  Score: '1%',
  Ranking: '43',
  Pic: 'https://resizing.flixster.com/2vD66xTlMju_K-VwGho1pj1aeAs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p35313_p_v8_am.jpg',
  Syn: 'Synopsis: When the investigations of supernatural detective Edward Carnby (Christian Slater) led him to uncover a long-lost tribe called the Abskani, he finds out that they…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/alone_in_the_dark',
  Director: 'Uwe Boll',
  Distributor: 'Lionsgate Films',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 44,
  Title: 'The Master of Disguise',
  Score: '1%',
  Ranking: '44',
  Pic: 'https://resizing.flixster.com/grJWAtxZqfOXQ7rnTnqocBooEHs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30113_p_v8_ab.jpg',
  Syn: 'Synopsis: Pistachio Disguisey, a genial waiter at his father Fabrizio’s Italian restaurant, possesses an uncanny knack for mimicry. What he doesn’t know is that his talent…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/master_of_disguise',
  Director: 'Perry Andelin Blake',
  Distributor: 'Columbia Pictures',
  Genres: 'Comedy'
},

{
  id: 45,
  Title: 'Daddy Day Camp',
  Score: '1%',
  Ranking: '45',
  Pic: 'https://resizing.flixster.com/CfMXnuHXsY9HfJ6s_otFCS5jfWw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p167209_p_v13_bd.jpg',
  Syn: 'Synopsis: Spurred on by their wives’ insistence that their children attend summer camp, daycare entrepreneurs Charlie Hinton (Cuba Gooding Jr.) and his friend Phil (Paul Rae)…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/daddy_day_camp',
  Director: 'Fred Savage',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Kids & Family, Comedy'
},

{
  id: 46,
  Title: 'Disaster Movie',
  Score: '1%',
  Ranking: '46',
  Pic: 'https://resizing.flixster.com/cFgQl5ohUcUJsuE-B3EkTjqEWI4=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p180822_p_v10_an.jpg',
  Syn: 'Synopsis: During a fateful night, a group of impossibly attractive 20-somethings (Matt Lanter, Vanessa Minnillo, Kim Kardashian) must dodge a series of man-made and natural disasters….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/disaster_movie',
  Director: 'Jason Friedberg, Aaron Seltzer',
  Distributor: 'Lionsgate Films',
  Genres: 'Comedy'
},

{
  id: 47,
  Title: 'Twisted',
  Score: '3%',
  Ranking: '47',
  Pic: 'https://resizing.flixster.com/5ZW7hu5Z9Oh6yJ4RdIAHDlbTky0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30761_p_v10_aa.jpg',
  Syn: 'Synopsis: Recently promoted and transferred to the homicide division, Inspector Jessica Shepard feels pressure to prove herself — and what better way than by solving San…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/twisted',
  Director: 'Philip Kaufman',
  Distributor: 'Summit EntertainmentParamount Pictures',
  Genres: 'Mystery & Thriller, Crime, Drama'
},

{
  id: 48,
  Title: 'Epic Movie',
  Score: '2%',
  Ranking: '48',
  Pic: 'https://resizing.flixster.com/epyswANllBX6Dj1AcXUxkK2HtE0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p164240_p_v8_aa.jpg',
  Syn: 'Synopsis: Four adult orphans (Kal Penn, Adam Campbell, Faune Chambers, Jayma Mays) have an incredible adventure in a spoof of blockbuster and fantasy films. They visit…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/epic_movie',
  Director: 'Jason Friedberg, Aaron Seltzer',
  Distributor: '20th Century Fox',
  Genres: 'Comedy, Adventure'
},

{
  id: 49,
  Title: 'Crossover',
  Score: '2%',
  Ranking: '49',
  Pic: 'https://resizing.flixster.com/rFScu42lNu1NHKvYdDvgy--YnNY=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p161396_p_v10_aa.jpg',
  Syn: 'Synopsis: The lives of a gifted athlete and his best friend change when they take a fateful trip to Los Angeles. The young hopefuls must use…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/crossover',
  Director: 'Preston A. Whitmore II',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Drama'
},

{
  id: 50,
  Title: 'Jaws the Revenge',
  Score: '2%',
  Ranking: '50',
  Pic: 'https://resizing.flixster.com/uy-KFzeJXMqjUyh923rF4cikpu4=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10176_p_v10_aa.jpg',
  Syn: 'Synopsis: The family of widow Ellen Brody (Lorraine Gary) has long been plagued by shark attacks, and this unfortunate association continues when her son is the…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/jaws_the_revenge',
  Director: 'Joseph Sargent',
  Distributor: 'Universal PicturesMCA/Universal Pictures [us]',
  Genres: 'Mystery & Thriller, Horror, Adventure'
},

{
  id: 51,
  Title: 'The In Crowd',
  Score: '2%',
  Ranking: '51',
  Pic: 'https://resizing.flixster.com/lxP9TE0YJdRhN5THp9rWJjVNz_g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p25850_p_v8_aa.jpg',
  Syn: 'Synopsis: Adrien Williams has spent time at a psychiatric hospital, learning to come to terms with a troubled past and is looking for a quiet, anonymous…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/1098652-in_crowd',
  Director: 'Mary Lambert',
  Distributor: 'Morgan Creek ProductionsWarner Bros.',
  Genres: 'Mystery & Thriller'
},

{
  id: 52,
  Title: 'One for the Money',
  Score: '2%',
  Ranking: '52',
  Pic: 'https://resizing.flixster.com/n-fIDpv14Xdkwt8XZv32KYBK4mE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8482359_p_v10_aa.jpg',
  Syn: 'Synopsis: New Jersey native Stephanie Plum (Katherine Heigl) has plenty of attitude, even if she is broke after six months of unemployment. Desperate for money, Stephanie…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/one_for_the_money',
  Director: 'Julie Anne Robinson',
  Distributor: 'Lionsgate Films',
  Genres: 'Action, Comedy'
},

{
  id: 53,
  Title: 'Texas Rangers',
  Score: '2%',
  Ranking: '53',
  Pic: 'https://resizing.flixster.com/YO1DsQlODEy8bD9pnj0WE7ahO30=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p24689_p_v10_ab.jpg',
  Syn: 'Synopsis: Texas, 1875. In a land without justice, where chaos reigns, one legendary man, Leander McNelly (Dylan McDermott), is chosen to lead a group of unlikely…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/1111103-texas_rangers',
  Director: 'Steve Miner',
  Distributor: '',
  Genres: 'Western, Adventure'
},

{
  id: 54,
  Title: 'Meet the Spartans',
  Score: '2%',
  Ranking: '54',
  Pic: 'https://resizing.flixster.com/6ghqsGm0Us00PNFA74DzBGlXOOs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p175519_p_v12_am.jpg',
  Syn: 'Synopsis: When Xerxes (Ken Davitian), the evil god king of Persia, sends his massive army to Sparta, King Leonidas (Sean Maguire) and 13 strapping warriors rise…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/meet_the_spartans',
  Director: '',
  Distributor: '',
  Genres: ''
},

{
  id: 55,
  Title: 'King\'s Ransom',
  Score: '0%',
  Ranking: '55',
  Pic: 'https://resizing.flixster.com/aMd4kE2a8LcEW-VLbSR8Vwoe9-I=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p35580_p_v8_ad.jpg',
  Syn: 'Synopsis: When the rich and arrogant Malcolm King (Anthony Anderson) informs his wife, Renee (Kellita Smith), that he plans to divorce her, she becomes intent on…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/kings_ransom',
  Director: 'Jeff Byrd',
  Distributor: 'New Line Cinema',
  Genres: 'Comedy'
},

{
  id: 56,
  Title: 'Strange Wilderness',
  Score: '2%',
  Ranking: '56',
  Pic: 'https://resizing.flixster.com/Q7cV4hl_So7IjoixzJMV--7CsOE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p171736_p_v8_as.jpg',
  Syn: 'Synopsis: Peter Gaulke takes over when his father, a respected wildlife TV host, dies, but receives far less success. When the show is threatened with cancellation,…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/strange_wilderness',
  Director: 'Fred Wolf',
  Distributor: 'Paramount Pictures',
  Genres: 'Comedy'
},

{
  id: 57,
  Title: 'Baby Geniuses',
  Score: '2%',
  Ranking: '57',
  Pic: 'https://resizing.flixster.com/5knt1hoPBlexb0yt9kUoLI_DffE=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22720_p_v13_ae.jpg',
  Syn: 'Synopsis: Evil partners (Kathleen Turner, Christopher Lloyd) experiment on an infant and send his twin to a reputable research nursery.',
  URL: 'https://www.rottentomatoes.com/m/baby_geniuses',
  Director: 'Bob Clark',
  Distributor: 'Sony Pictures EntertainmentTriStar Pictures',
  Genres: 'Kids & Family, Comedy'
},

{
  id: 58,
  Title: 'Kickin\' It Old Skool',
  Score: '2%',
  Ranking: '58',
  Pic: 'https://resizing.flixster.com/4r1zeBHiegiEgzQ_2k_P8qsO-PU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p167430_p_v10_ab.jpg',
  Syn: 'Synopsis: At a talent show in 1986, young Justin Schumacher suffers a head injury and slips into a coma. Twenty years later, Justin (Jamie Kennedy) awakes…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/kickin_it_old_school',
  Director: 'Harvey Glazer',
  Distributor: 'Yari Film Group',
  Genres: 'Comedy'
},

{
  id: 59,
  Title: 'Nina',
  Score: '2%',
  Ranking: '59',
  Pic: 'https://resizing.flixster.com/S9yGK1qUBkjITV6dKKpkMfotNSQ=/200x300/v2/https://resizing.flixster.com/30kjmmJWnfju7RNvoPFwCW0SMIA=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzgyOGNlYmNmLTg3NzctNGJkNC1hNzY2LWMyN2IxZGI3M2EyNi53ZWJw',
  Syn: 'Synopsis: Manager Clifton Henderson (David Oyelowo) helps singer and pianist Nina Simone (Zoe Saldana) rediscover her love for music.',
  URL: 'https://www.rottentomatoes.com/m/nina_2016',
  Director: 'Cynthia Mort',
  Distributor: 'RLJ Entertainment',
  Genres: 'Biography, History, Drama, Music'
},

{
  id: 60,
  Title: 'Because I Said So',
  Score: '3%',
  Ranking: '60',
  Pic: 'https://resizing.flixster.com/IOLZSZAeWWfZ6qPs1iZDVwVL_DQ=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p163056_p_v10_aa.jpg',
  Syn: 'Synopsis: Daphne Wilder (Diane Keaton) is the proud mother of three women: Milly (Mandy Moore), Maggie (Lauren Graham) and Mae (Piper Perabo), and her love for…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/because_i_said_so',
  Director: 'Michael Lehmann',
  Distributor: 'Universal Pictures',
  Genres: 'Romance, Comedy'
},

{
  id: 61,
  Title: 'Battlefield Earth',
  Score: '3%',
  Ranking: '61',
  Pic: 'https://resizing.flixster.com/8mcJf1HRXwt5IoMkd5lgkvKyfpc=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p26774_p_v10_ac.jpg',
  Syn: 'Synopsis: In the year 3000, there are no countries, no cities… Earth is a wasteland. And man is an endangered species. As the leader of the…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/battlefield_earth',
  Director: 'Roger Christian',
  Distributor: 'Warner Bros.',
  Genres: 'Sci-Fi, Adventure, Action'
},

{
  id: 62,
  Title: 'Getaway',
  Score: '4%',
  Ranking: '62',
  Pic: 'https://resizing.flixster.com/W9DR0tz5KXn08zGzcY22xTNeOx8=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p9771080_p_v10_aa.jpg',
  Syn: 'Synopsis: Though he used to race cars for a living, Brent Magna (Ethan Hawke) is now pitted against the clock in the most important race of…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/getaway',
  Director: 'Courtney Solomon',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 63,
  Title: 'Godsend',
  Score: '2%',
  Ranking: '63',
  Pic: 'https://resizing.flixster.com/S029rqT77D6-XJM1jz1t5W1qGFw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p34315_p_v8_aa.jpg',
  Syn: 'Synopsis: After Paul Duncan (Greg Kinnear) and his wife, Jessie (Rebecca Romijn-Stamos), lose their young son, Adam (Cameron Bright), in an accident, they are approached by…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/godsend',
  Director: 'Nick Hamm, Frank M. Calo',
  Distributor: 'Lionsgate Films',
  Genres: 'Mystery & Thriller, Horror'
},

{
  id: 64,
  Title: 'Rollerball',
  Score: '3%',
  Ranking: '64',
  Pic: 'https://resizing.flixster.com/xrpa-VyZ7eIEJ_Vnb6lvpCvq3y0=/200x300/v2/https://resizing.flixster.com/iFd_-3s0QugLc770rUyjHICPKZM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzc5NGQxYTIwLTIzMzYtNDg1OC1hMDMyLWNmMzYxOTViYTUwZS53ZWJw',
  Syn: 'Synopsis: Jonathan is the most popular player in the fastest and most extreme sport of all time: rollerball. Along with teammates Marcus and Aurora, Jonathan is…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/rollerball_2002',
  Director: 'John McTiernan',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Action'
},

{
  id: 65,
  Title: 'Jack and Jill',
  Score: '3%',
  Ranking: '65',
  Pic: 'https://resizing.flixster.com/S5tp0KFTVP-7scxRRBPtDHoo8Fo=/200x300/v2/https://resizing.flixster.com/r9TEymdxxJ7uAvmQOeGysZ6rV1Y=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzdlMjJhNWRiLWYwMWMtNGZjMS05YWMzLWRhNjEyY2YwYjM1ZS5qcGc=',
  Syn: 'Synopsis: Thanksgiving is usually a happy time, but ad executive Jack (Adam Sandler) dreads the holiday because his twin sister, Jill (also Sandler), makes her annual…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/jack_and_jill_2011',
  Director: 'Dennis Dugan',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Comedy'
},

{
  id: 66,
  Title: 'FeardotCom',
  Score: '3%',
  Ranking: '66',
  Pic: 'https://resizing.flixster.com/hSjpPWGxDJ0f4AS9HNWyrvKD2z0=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p30272_p_v12_ag.jpg',
  Syn: 'Synopsis: When four bodies are discovered among the industrial decay and urban grime of New York City, brash young detective Mike Reilly (Stephen Dorff) teams with…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/feardotcom_2002',
  Director: 'William Malone',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 67,
  Title: 'Half Past Dead',
  Score: '3%',
  Ranking: '67',
  Pic: 'https://resizing.flixster.com/gFN3ZWmRRKz-G54ZOJHgwRMuQ54=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p29998_p_v8_aj.jpg',
  Syn: 'Synopsis: Criminal mastermind Donny/49er One (Morris Chestnut) has set in motion a plan to infiltrate a high-tech prison in order to persuade a death row inmate…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/half_past_dead',
  Director: 'Don Michael Paul',
  Distributor: 'Screen Gems',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 68,
  Title: 'The Roommate',
  Score: '3%',
  Ranking: '68',
  Pic: 'https://resizing.flixster.com/yQDE-xSED0mli8ov9Ao5TTt1ens=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8323138_p_v8_ah.jpg',
  Syn: 'Synopsis: When Sara (Minka Kelly), a young design student from Iowa, arrives for college in Los Angeles, she is eager to fit in and get to…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/the_roommate',
  Director: 'Christian E. Christiansen',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Mystery & Thriller, Drama'
},

{
  id: 69,
  Title: 'Deuces Wild',
  Score: '3%',
  Ranking: '69',
  Pic: 'https://resizing.flixster.com/DOs3ucmIKAoew7NXEc7bZTNdSOs=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p29220_p_v8_aa.jpg',
  Syn: 'Synopsis: Leon (Stephen Dorff) and Bobby (Brad Renfro) are brothers who, with their friends, are determined to maintain the way of life in their neighborhood. They…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/deuces_wild',
  Director: 'Scott Kalvert',
  Distributor: 'United Artists',
  Genres: 'Crime, Drama'
},

{
  id: 70,
  Title: 'The Mod Squad',
  Score: '3%',
  Ranking: '70',
  Pic: 'https://resizing.flixster.com/lEEgq-tc3GJ-Ng_ktIfzjh1N3yI=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22803_p_v8_ac.jpg',
  Syn: 'Synopsis: Julie (Claire Danes) is on her way to jail for assault. Arsonist Linc (Omar Epps) is looking at serious prison time. And Pete (Giovanni Ribisi)…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/mod_squad',
  Director: 'Scott Silver',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Drama, Action, Mystery & Thriller, Comedy, Crime'
},

{
  id: 71,
  Title: 'Winnie-the-Pooh: Blood and Honey',
  Score: '3%',
  Ranking: '71',
  Pic: 'https://resizing.flixster.com/wO3xIgJvuAQO8nptz3LI2ugQ6qg=/200x300/v2/https://resizing.flixster.com/x38YTTwZhjxXX8A24ZNCekdc2bc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzBiMTJlNDMwLTVjYmQtNDg4NS1hZGM3LTQ2MTMzNjZkM2VjMy5qcGc=',
  Syn: 'Synopsis: The days of adventures and merriment have come to an end, as Christopher Robin, now a young man, has left Winnie-The-Pooh and Piglet to fend…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/winnie_the_pooh_blood_and_honey',
  Director: 'Rhys Frake-Waterfield',
  Distributor: 'Fathom Events',
  Genres: 'Horror'
},

{
  id: 72,
  Title: 'Street Fighter: The Legend of Chun-Li',
  Score: '3%',
  Ranking: '72',
  Pic: 'https://resizing.flixster.com/LyhPiCRjOrFoOYBLtlTu7OL6rLA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p183255_p_v8_ai.jpg',
  Syn: 'Synopsis: In Bangkok, Bison (Neal McDonough), a crime boss, and his henchmen (Michael Clarke Duncan, Josie Ho, Taboo) begin a bid for power in the city’s…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/street_fighter_the_legend_of_chun_li',
  Director: 'Andrzej Bartkowiak',
  Distributor: '20th Century Fox',
  Genres: 'Action, Adventure'
},

{
  id: 73,
  Title: 'Down to You',
  Score: '4%',
  Ranking: '73',
  Pic: 'https://resizing.flixster.com/67xSeaiyGZXdKRkNynk55sWbIBA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p22644_p_v10_ae.jpg',
  Syn: 'Synopsis: College coeds in New York City, Al (Freddie Prinze Jr.), the son of a celebrity chef (Henry Winkler), and Imogen (Julia Stiles), a talented artist,…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/down_to_you',
  Director: 'Kris Isacsson',
  Distributor: 'Miramax Films',
  Genres: 'Romance, Comedy'
},

{
  id: 74,
  Title: 'The Apparition',
  Score: '3%',
  Ranking: '74',
  Pic: 'https://resizing.flixster.com/gDpjwu1ipkEGmzqrIDt_3HyUt0A=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8846068_p_v8_ag.jpg',
  Syn: 'Synopsis: Plagued by frightening occurrences in their home, Kelly (Ashley Greene) and Ben (Sebastian Stan) learn that a university’s parapsychology experiment produced an entity that is…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/the_apparition',
  Director: 'Todd Lincoln',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Horror'
},

{
  id: 75,
  Title: 'House of the Dead',
  Score: '3%',
  Ranking: '75',
  Pic: 'https://resizing.flixster.com/qmDucj_5e2UjmJAn25ihXw5YFEo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p32555_p_v8_ad.jpg',
  Syn: 'Synopsis: Simon (Tyron Leitso) and Greg (Will Sanderson) meet a group of friends and set out to attend a rave on a remote island. When they…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/1126175-house_of_the_dead',
  Director: 'Uwe Boll',
  Distributor: 'Artisan Entertainment',
  Genres: 'Horror, Action'
},

{
  id: 76,
  Title: 'The Haunting of Molly Hartley',
  Score: '3%',
  Ranking: '76',
  Pic: 'https://resizing.flixster.com/uwDfArOfTi9_Vn1J4DaT2Rx0hHA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p181022_p_v10_ab.jpg',
  Syn: 'Synopsis: After surviving a brutal attack by her insane mother, teenage Molly (Haley Bennett) is eager to get a fresh start at a new school. Attracting…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/haunting_of_molly_hartley',
  Director: 'Mickey Liddell',
  Distributor: 'Freestyle Releasing',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 77,
  Title: 'War of the Worlds',
  Score: '4%',
  Ranking: '77',
  Pic: 'https://resizing.flixster.com/SRPPfIsfJaa_9saHGwOvqqvKVUo=/200x300/v2/https://resizing.flixster.com/ro8aPRpAVjgx9rLl60Kub10emD8=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzIwMTc5YjE2LWFhZWYtNDZjZC1iMTUwLTY4ZjhhYzJmNjhlZi5qcGc=',
  Syn: 'Synopsis: A computer security analyst working for the U.S. government finds his daily life disrupted by an alien attack. Accustomed to dealing with virtual threats, his…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/war_of_the_worlds_2025',
  Director: 'Rich Lee',
  Distributor: 'Universal Pictures',
  Genres: 'Sci-Fi, Adventure, Drama, Mystery & Thriller'
},

{
  id: 78,
  Title: 'Bucky Larson: Born to Be a Star',
  Score: '3%',
  Ranking: '78',
  Pic: 'https://resizing.flixster.com/-xEDJZkh4orWA2-rrV_bUT0sz6A=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8045330_p_v8_ak.jpg',
  Syn: 'Synopsis: Innocent Midwesterner Bucky Larson (Nick Swardson) works in a dead-end job as a grocery bagger and has never even kissed a girl. Obviously, his life…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/bucky_larson_born_to_be_a_star',
  Director: 'Tom Brady',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Comedy'
},

{
  id: 79,
  Title: 'Deal',
  Score: '3%',
  Ranking: '79',
  Pic: 'https://resizing.flixster.com/bongfFwlGD8-Lrqd92uAoMYQKwU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p172319_p_v10_ad.jpg',
  Syn: 'Synopsis: Tommy Vinson (Burt Reynolds), a former cardsharp, gave up poker years ago when his wife threatened to leave him. Tommy finds a way to get…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/1193335-deal',
  Director: 'Gil Cates Jr.',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Drama'
},

{
  id: 80,
  Title: 'The Darkness',
  Score: '3%',
  Ranking: '80',
  Pic: 'https://resizing.flixster.com/rTcwzju7x3r6P2mxbQPQvzOjFU8=/200x300/v2/https://resizing.flixster.com/BS2IGFy3BHetz0-rZdXOf6qftOk=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzgwMTljYjBiLTNjY2QtNGQ5Yy1hMzI0LTdiZmY0MWY5NjQzZC53ZWJw',
  Syn: 'Synopsis: Peter Taylor (Kevin Bacon), his wife Bronny and their two children return to Los Angeles after a fun-filled vacation to the Grand Canyon. Strange events…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/the_darkness',
  Director: 'Greg McLean',
  Distributor: 'High Top Releasing',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 81,
  Title: 'Cool as Ice',
  Score: '3%',
  Ranking: '81',
  Pic: 'https://resizing.flixster.com/kosXaMGMCSK-GxrwjIJIDn4csUw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p13526_p_v10_ab.jpg',
  Syn: 'Synopsis: Johnny (Vanilla Ice) is a rebellious rapper whose ice-cold heart thaws when he sets eyes on Kristin Minter (Kristin Minter). They couldn’t be more different….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/cool_as_ice',
  Director: 'David Kellogg',
  Distributor: 'MCA/Universal Pictures [us]',
  Genres: 'Musical, Romance'
},

{
  id: 82,
  Title: 'Passion Play',
  Score: '3%',
  Ranking: '82',
  Pic: 'https://resizing.flixster.com/s8n8__ZAGRI9aFQ9J5GoSa6yWKw=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8585089_p_v8_aa.jpg',
  Syn: 'Synopsis: A washed-up musician (Mickey Rourke) tries to protect an enigmatic winged woman (Megan Fox) from a merciless gangster (Bill Murray) who wants her all to…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/passion_play',
  Director: 'Mitch Glazer',
  Distributor: 'Image Entertainment',
  Genres: 'Drama, Mystery & Thriller'
},

{
  id: 83,
  Title: 'Staying Alive',
  Score: '4%',
  Ranking: '83',
  Pic: 'https://resizing.flixster.com/ZCSFbGCAwzcu9JMFT08q-tvUL1o=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6690_p_v10_an.jpg',
  Syn: 'Synopsis: Six years after his glittering triumph in the disco dance contest of “Saturday Night Fever,” an older and wiser Tony Manero (John Travolta) works as…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/staying_alive',
  Director: 'Sylvester Stallone',
  Distributor: '',
  Genres: 'Drama, Romance, Musical'
},

{
  id: 84,
  Title: 'Getting Even With Dad',
  Score: '3%',
  Ranking: '84',
  Pic: 'https://resizing.flixster.com/ZixSw_M6nlq2fS4a9HqtpyzjE3U=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15770_p_v10_af.jpg',
  Syn: 'Synopsis: Con man Ray Gleason (Ted Danson) is going after one last heist — a stash of rare coins — when his estranged son, Timmy (Macaulay…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/getting_even_with_dad',
  Director: 'Howard Deutch',
  Distributor: '',
  Genres: 'Kids & Family, Comedy'
},

{
  id: 85,
  Title: 'McHale\'s Navy',
  Score: '4%',
  Ranking: '85',
  Pic: 'https://resizing.flixster.com/th_PUnZfyrkFl8az2hfwUawXUmA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p19265_p_v8_ab.jpg',
  Syn: 'Synopsis: Shopkeeper McHale (Tom Arnold) is called back to captain the PT-73 and save a Caribbean island from annihilation.',
  URL: 'https://www.rottentomatoes.com/m/1076097-mchales_navy',
  Director: 'Bryan Spicer',
  Distributor: 'Universal PicturesMCA/Universal Pictures [us]',
  Genres: 'Comedy, Action'
},

{
  id: 86,
  Title: 'Arsenal',
  Score: '3%',
  Ranking: '86',
  Pic: 'https://resizing.flixster.com/PsVy-2ZFQc7Ydo_N5ZvtbF4b00Q=/200x300/v2/https://resizing.flixster.com/MUR3p0DBRDRkZSUcOgZbJ6xhbBM=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzYxYTc1NDljLWVlYjctNDM4OC05MWIxLTZmMWVhODhmMWYwMy53ZWJw',
  Syn: 'Synopsis: The Lindel brothers, Mikey and JP, only had each other to rely on growing up. As adults, JP finds success as the owner of a…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/arsenal_2017',
  Director: 'Steven C. Miller',
  Distributor: 'Lionsgate Premiere',
  Genres: 'Action, Mystery & Thriller'
},

{
  id: 87,
  Title: 'Twelve',
  Score: '3%',
  Ranking: '87',
  Pic: 'https://resizing.flixster.com/uXgrk5yeZ5450C623hGbuWGDBy4=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8102399_p_v13_ab.jpg',
  Syn: 'Synopsis: A high-school dropout (Chace Crawford) sells drugs to his wealthy former classmates.',
  URL: 'https://www.rottentomatoes.com/m/twelve-2008',
  Director: 'Joel Schumacher',
  Distributor: 'Hannover House',
  Genres: 'Drama'
},

{
  id: 88,
  Title: 'The Toy',
  Score: '3%',
  Ranking: '88',
  Pic: 'https://resizing.flixster.com/0f7hH5sJWQ08Yzmd6dCIhY6EE2g=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p6306_p_v8_aa.jpg',
  Syn: 'Synopsis: Unemployed journalist Jack Brown (Richard Pryor) is attempting to make ends meet as the night janitor in a ritzy department store owned by Louisiana millionaire…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/toy',
  Director: 'Richard Donner',
  Distributor: '',
  Genres: 'Comedy'
},

{
  id: 89,
  Title: 'Love, Weddings & Other Disasters',
  Score: '4%',
  Ranking: '89',
  Pic: 'https://resizing.flixster.com/m1D-65TSHRWaTMUfnpvkx3rxAjk=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p19021749_p_v8_ah.jpg',
  Syn: 'Synopsis: A fussy celebrity caterer, a blind woman, a tour-bus guide and an inexperienced wedding planner search for love.',
  URL: 'https://www.rottentomatoes.com/m/love_weddings_and_other_disasters',
  Director: 'Dennis Dugan',
  Distributor: 'Saban Films',
  Genres: 'Romance, Comedy'
},

{
  id: 90,
  Title: 'The Whole Ten Yards',
  Score: '4%',
  Ranking: '90',
  Pic: 'https://resizing.flixster.com/_wf5bPU0DK24eqV6EcXvWCgoAoU=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p32738_p_v8_aa.jpg',
  Syn: 'Synopsis: After faking his death, former killer-for-hire Jimmy “The Tulip” Tudeski (Bruce Willis) retires to Mexico with his new wife, Jill (Amanda Peet), while his ex-wife,…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/whole_ten_yards',
  Director: 'Howard Deutch',
  Distributor: 'Warner Bros. Pictures',
  Genres: 'Comedy'
},

{
  id: 91,
  Title: 'Serving Sara',
  Score: '4%',
  Ranking: '91',
  Pic: 'https://resizing.flixster.com/clljWDvlojKIw-4TRs48afBeeUw=/200x300/v2/https://resizing.flixster.com/KyKKtFuglP1DP5sfBEcBTNKRPdc=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2ZiYzFiOWRmLTFiYjMtNGRhMi04MGNhLTY5Y2I5NWMxM2VjOC53ZWJw',
  Syn: 'Synopsis: When Sara (Elizabeth Hurley) is served divorce papers while she is in New York, she is stunned. Not about to lose the fortune she amassed…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/serving_sara',
  Director: 'Reginald Hudlin',
  Distributor: 'Paramount Pictures',
  Genres: 'Comedy, Romance, Drama'
},

{
  id: 92,
  Title: 'Bless the Child',
  Score: '4%',
  Ranking: '92',
  Pic: 'https://resizing.flixster.com/85jZtvLycSz3VIuJG4dMZzQdzGk=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p25962_p_v12_ab.jpg',
  Syn: 'Synopsis: When Maggie’s sister Jenna saddles her with an autistic newborn named Cody she touches Maggie’s heart and becomes the daughter she has always longed for….\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/bless_the_child',
  Director: 'Chuck Russell',
  Distributor: 'Icon Entertainment InternationalParamount Pictures',
  Genres: 'Mystery & Thriller'
},

{
  id: 93,
  Title: 'August Big Bad TEST film',
  Score: '4%',
  Ranking: '93',
  Pic: 'https://resizing.flixster.com/K9443Hxb8K6xKZYDM0660Nv5m0Y=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8158072_p_v10_aa.jpg',
  Syn: 'Synopsis: Becca, an angst-ridden teenager, is torn between two supernatural suitors: vampire Edward and werewolf Jacob. However, she must find a way to evade her controlling…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/august_big_bad_test_film',
  Director: '',
  Distributor: '',
  Genres: ''
},

{
  id: 94,
  Title: 'Code Name: The Cleaner',
  Score: '4%',
  Ranking: '94',
  Pic: 'https://resizing.flixster.com/K8obKqJ5u_4rV8N9XyK0_hMnyDA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p159766_p_v13_ae.jpg',
  Syn: 'Synopsis: When Jake (Cedric the Entertainer) awakes one morning in a strange hotel room, he finds himself in a bit of a predicament; there’s a corpse…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/code_name_the_cleaner',
  Director: 'Les Mayfield',
  Distributor: 'New Line Cinema',
  Genres: 'Comedy, Action'
},

{
  id: 95,
  Title: 'Flatliners',
  Score: '4%',
  Ranking: '95',
  Pic: 'https://resizing.flixster.com/m0O_fV-1Vh_ZBXfUCo_eJT5YWcg=/200x300/v2/https://resizing.flixster.com/y4Z57rkSjTrsp7lN2mnjwVJO6b0=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzY3MzBjMDA5LTAwZTEtNDA3NS05MDBhLTFkYzQ2M2M0ZTEwOS53ZWJw',
  Syn: 'Synopsis: Five medical students embark on a daring and dangerous experiment to gain insight into the mystery of what lies beyond the confines of life. The…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/flatliners_2017',
  Director: 'Niels Arden Oplev',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Mystery & Thriller, Sci-Fi'
},

{
  id: 96,
  Title: 'Speed 2: Cruise Control',
  Score: '4%',
  Ranking: '96',
  Pic: 'https://resizing.flixster.com/OIVLqxfbHXSAVD6I8n6-CMwKIcA=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p19492_p_v8_ak.jpg',
  Syn: 'Synopsis: Annie is looking forward to a Caribbean cruise with her cop boyfriend, Alex, who purchased the tickets to make up for lying about working on…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/speed_2_cruise_control',
  Director: 'Jan de Bont',
  Distributor: '',
  Genres: 'Action'
},

{
  id: 97,
  Title: 'The Covenant',
  Score: '4%',
  Ranking: '97',
  Pic: 'https://resizing.flixster.com/2tw2QVD_91kGUI5I8owHfoLy9NI=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p161451_p_v10_ba.jpg',
  Syn: 'Synopsis: In the 17th century, five families with supernatural powers make a pact of silence. Eventually one power-hungry family is banished. The descendants of those four…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/covenant',
  Director: 'Renny Harlin',
  Distributor: 'Sony Pictures Entertainment',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 98,
  Title: 'The Fog',
  Score: '4%',
  Ranking: '98',
  Pic: 'https://resizing.flixster.com/O0CBHFwm_LTd9ic_wYi-Ycs0wYo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p89604_p_v10_ae.jpg',
  Syn: 'Synopsis: The prosperous town of Antonio Bay, Ore., is born in blood, as the town’s founders get their money by murdering a colony of lepers. But…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/fog',
  Director: 'Rupert Wainwright',
  Distributor: 'Sony Pictures Classics',
  Genres: 'Horror, Mystery & Thriller'
},

{
  id: 99,
  Title: 'Material Girls',
  Score: '4%',
  Ranking: '99',
  Pic: 'https://resizing.flixster.com/B_I8EGN3HrzSC2FtPi-IRRIQ4RM=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p161943_p_v13_af.jpg',
  Syn: 'Synopsis: Two sibling cosmetics heiresses (Hilary Duff, Haylie Duff) must grow up quickly when a company scandal leaves them penniless. Though it is tempting to follow…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/material_girls',
  Director: 'Martha Coolidge',
  Distributor: 'Metro-Goldwyn-Mayer',
  Genres: 'Comedy, Drama'
},

{
  id: 100,
  Title: 'A Little Bit of Heaven',
  Score: '4%',
  Ranking: '100',
  Pic: 'https://resizing.flixster.com/VLAqgx-JxZVTybLVfP9z6upIKSo=/200x300/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p8520872_p_v11_ak.jpg',
  Syn: 'Synopsis: New Orleans ad executive Marley Corbett (Kate Hudson) is a free-spirited woman who embraces her easy sexuality, shuns commitment, and gains support and strength from…\t\t\t\t\t\t\t\t\t\t\tView Full Synopsis',
  URL: 'https://www.rottentomatoes.com/m/a_little_bit_of_heaven_2011',
  Director: 'Nicole Kassell',
  Distributor: 'Millennium Films',
  Genres: 'Comedy, Drama, Romance'
},

]

for (const movie of movieList) {
  run(
    `INSERT INTO movies (id, Title, Score, Ranking, Pic, Syn, URL, Director, Distributor, Genres)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    movie.id,
    movie.Title,
    movie.Score,
    movie.Ranking,
    movie.Pic,
    JSON.stringify(movie.Syn),
    movie.URL,
    movie.Director,
    movie.Distributor,
    movie.Genres
  );
}

console.log("Successfully added 100 movies!");
console.log(rows("SELECT Ranking, Title FROM movies"));

db.close();
