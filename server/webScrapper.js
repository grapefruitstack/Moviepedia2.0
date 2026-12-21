import * as cheerio from 'cheerio';
(async () => {
  const url = 'https://editorial.rottentomatoes.com/guide/worst-movies-of-all-time/';
  const response = await fetch(url);
  
  const $ = cheerio.load(await response.text());


  function Movie(title, score, ranking, pic,synops){
    this.Title= title;
    this.Score = score;
    this.Ranking=ranking;
    this.Pic = pic;
    this.Syn = synops;
  }
  const titles = $('a.meta-title').map((_,el)=>$(el).text().trim()).get();
  const scores = $('div.meta-scores-wrapper').map((_,el)=>$(el).text().trim()).get();
  const rankings= $('span.indicator').map((_,el)=>$(el).text().trim()).get();
  const pics = $('img.article_poster.poster').map((_,el)=>$(el).attr('src')).get();
  const synops = $('p.meta-detail:contains("Synopsis:")').map((_,el)=>$(el).text().trim()).get();
  // for(var i in 100){
  //   movieList[i] = [{title: titles[i],score: scores[i],ranking: rankings[i],pic: pics[i]}]
  // }
  var movieList = []
  //console.log(movieList[0].title);
   for(let i =0; i<100; i++){
     movieList[i] = new Movie(titles[i],scores[i],rankings[i],pics[i],synops[i])
   }
   for(var i in movieList){
     console.log(movieList[i])
   }
   //sendMoveieList(movieList);
})
();

  // export default function sendMoveieList(list){
  // return movieList;
  // }
