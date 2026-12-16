// D24: article content (30 stories). Every article card on desktop and mobile opens the story that matches it.
// Fields: sp (sport key for fallbacks/related), eb (league badge), sb (subtitle), t (headline), alts (card headlines that are the same story),
// img (hero), fig [img, caption] (optional inline image), by, ago, read, lead, p1, h2a, p2, p3, h2b, p4, next (optional fixture widget).
const KARTS = {
  lomax: { sp: 'NRL', eb: 'NRL', t: "Inside fiery NRL meeting as clubs turn on Storm over Lomax plot: Crawls", alts: ["Inside fiery NRL meeting as clubs turn on Storm over Lomax plot", "Eels confirm stance on Lomax release"], img: 'nm_top_lg', native: 1 },

  panthers: { sp: 'NRL', eb: 'NRL', sb: 'Round 18: Panthers 32-10 Broncos', t: "Panthers dominate Broncos to stay perfect at home", img: 'br_l2', fig: ['br_l1', "Brisbane’s first-half try kept them in touch at the break."], by: 'Tom Keighran', ago: '2h ago', read: '4m read',
    lead: "Penrith turned on a clinical second-half display to beat Brisbane 32-10 and keep their unbeaten home record intact in Round 18.",
    p1: ["For 40 minutes this looked like the arm wrestle everyone expected. Brisbane led 10-8 at the break after a long-range try down the right edge, and the Broncos’ middle forwards were matching the Panthers carry for carry.", "Then the game turned on a seven-minute burst after halftime. Two tries down the left edge, both created by sharp ball movement from Nathan Cleary, put Penrith ahead for good and drained the fight out of the visitors."],
    h2a: 'Cleary pulls the strings',
    p2: ["Cleary finished with two try assists, a 40/20 and a perfect night off the tee, and his kicking game pinned Brisbane in their own half for most of the second period. The Broncos completed at just 68 per cent after the break.", "Penrith’s defence was just as impressive. Brisbane made 11 line breaks in their previous match but managed only two here, with the Panthers’ edge defenders shutting down the shift plays that had hurt them early."],
    p3: ["The result keeps Penrith perfect at home this season and lifts them into the top two, with a five-day turnaround to a Thursday night clash against Melbourne.", "For Brisbane, the loss leaves them clinging to a top-four spot with a tough run home. The coaching staff will review a penalty count that finished 7-2 against them, but the bigger concern is a completion rate that fell away when the pressure came on."],
    h2b: 'Injury watch',
    p4: ["Brisbane are sweating on a hamstring complaint to a starting centre, who left the field early in the second half and did not return. Scans are expected early in the week.", "Penrith came through unscathed and are expected to name an unchanged side, with their forward pack once again laying the platform. Watch the full replay and extended highlights on Kayo."] },

  catslions: { sp: 'AFL', eb: 'AFL', sb: 'Super Saturday: Geelong 12.10 (82) d Brisbane 11.12 (78)', t: "Cats hold off Lions in Super Saturday thriller at GMHBA", alts: ["Cats hold off Lions in Super Saturday thriller"], img: 'mc_hl2', fig: ['mc_hl3', "Brisbane threw everything at the Cats in a frantic final term."], by: 'Jess Moran', ago: '1h ago', read: '4m read',
    lead: "Geelong survived a wild final quarter to beat Brisbane by four points at GMHBA Stadium and move into outright second on the ladder.",
    p1: ["The Cats led by 23 points at three-quarter time and looked set to cruise home, but the Lions kicked four of the first five goals of the last term to set up a grandstand finish in front of a sell-out crowd.", "With 40 seconds left and Brisbane pressing deep in attack, a desperate smother on the goal line forced the ball out of bounds and the Cats held on as the final siren sounded."],
    h2a: 'Cameron the difference',
    p2: ["Jeremy Cameron was outstanding, kicking four goals from 11 marks and providing a reliable target every time Geelong went forward. His third goal, a set shot from the boundary in the third quarter, sparked a decisive five-goal run.", "Geelong’s midfield won the clearance count 42-35 and their pressure around the ball forced Brisbane into 18 turnovers in the first half alone, which led directly to six Cats goals."],
    p3: ["Brisbane will rue their accuracy. The Lions kicked 11.12 and missed three set shots inside 30 metres in the second quarter, when they had the run of play and could have taken control.", "Lachie Neale was the Lions’ best with 34 disposals and nine clearances, while Charlie Cameron kicked three goals, including two in the final term that brought the margin back inside a kick."],
    h2b: 'What it means',
    p4: ["The win lifts Geelong to 15 wins and a percentage boost that could prove crucial in the race for a home qualifying final. The Cats travel to the MCG next week.", "Brisbane drop to fourth but remain two games clear of fifth. Relive every goal from Super Saturday in the extended highlights on Kayo, available now."] },

  viney: { sp: 'AFL', eb: 'AFL', sb: 'New chapter at West Coast', t: "Viney opens up on Demons exit after Eagles switch", img: 'nm_c1_lg', by: 'Sam Whitlock', ago: '16 Oct', read: '3m read',
    lead: "Jack Viney admits his Melbourne exit came as a surprise as the premiership midfielder begins a new chapter at West Coast.",
    p1: ["Viney, who played more than 200 games for the Demons and was a key part of their 2021 premiership, was traded to the Eagles in the final days of the trade period after Melbourne signalled they were prepared to let him go.", "Speaking at his first media session in Perth, the 32-year-old said the conversations with Melbourne caught him off guard, but that he quickly came to see the move as a fresh challenge rather than a setback."],
    h2a: 'A leader for a young list',
    p2: ["West Coast have one of the youngest lists in the competition and Viney will be expected to bring the hard edge and contested ball winning that made him a fan favourite at the MCG.", "Eagles officials see him as a short-term mentor for their emerging midfield group, with the club’s list manager describing the deal as a rare chance to add premiership experience at a modest price."],
    p3: ["For Melbourne, the decision is part of a broader reset after a disappointing season. The Demons used the pick they received in the deal to move up the draft order, with a focus on adding speed through the midfield.", "Viney said there were no hard feelings and that he remained grateful to the Melbourne supporters, who he described as a big part of why the club will always be special to him and his family."],
    h2b: 'Pre-season starts now',
    p4: ["Viney will join his new teammates for the start of pre-season training next month. He is expected to slot straight into the Eagles’ starting midfield for the opening round.", "Catch every AFL Premiership match live and on demand on Kayo, with no ad breaks during play."] },

  trade: { sp: 'AFL', eb: 'AFL', sb: 'Trade period wrap', t: "AFL trade deadline: Seven deals in frantic final 15 minutes", alts: ["Trade deadline: Seven deals in frantic final 15 minutes", "12-club bidding war; contender set to be raided: 61 off-contract", "12-club bidding war; contender set to be raided"], img: 'nm_c1_m1', by: 'Sam Whitlock', ago: '14 Oct', read: '4m read',
    lead: "The AFL trade period went down to the wire again, with seven deals lodged in the last 15 minutes before the deadline closed on Wednesday night.",
    p1: ["After a slow first week, club list managers worked the phones late into the evening as a series of complex deals involving future picks finally came together at AFL House in Melbourne.", "In total 31 trades were completed across the two weeks, involving 24 players and more than 60 draft selections, making it one of the busiest periods since free agency was introduced."],
    h2a: 'Late drama',
    p2: ["The biggest deal of the night saw a three-club trade involving a key forward, a first-round pick and two future selections lodged with less than four minutes remaining.", "One club recruiter described the final hour as controlled chaos, with deals being agreed in principle and then reworked several times as clubs chased the best possible draft hand."],
    p3: ["Several rebuilding clubs used the final day to stockpile picks for what recruiters believe is a strong national draft, while contenders paid overs for experienced midfielders who can make an immediate impact.", "Not every deal got over the line. At least two players who nominated new clubs will remain where they are after negotiations stalled over the value of future picks."],
    h2b: 'What happens next',
    p4: ["Attention now turns to the delisted free agent period and the national draft in November, where clubs will finalise their lists for next season.", "Follow every move, plus analysis from the Kayo AFL team, across the trade, free agency and draft periods on Kayo."] },

  giants: { sp: 'AFLW', eb: 'AFLW', sb: 'Round 9: GWS 4.6 (30) d Hawthorn 4.5 (29)', t: "One-point thriller: Giants stun Hawks to leave finals hopes on edge", alts: ["One-point thriller: Giants deal Hawks a finals blow"], img: 'nm_s2', fig: ['mc_v4', "Hawthorn had the ball in attack in the final minute but could not find a winner."], by: 'Ellie Park', ago: '18 Oct', read: '3m read',
    lead: "GWS held on for a one-point win over Hawthorn in a tense finish that has thrown the race for the AFLW top eight wide open.",
    p1: ["The Hawks trailed by a point when they won a free kick 35 metres out with less than a minute on the clock, but the set shot sailed to the right and the Giants cleared the ball to the wing as the siren sounded.", "It was a gutsy win for the Giants, who were missing three of their best players and had to absorb wave after wave of Hawthorn pressure in a low-scoring final quarter."],
    h2a: 'Defence wins out',
    p2: ["GWS conceded only one goal after half-time, with their back six winning a string of crucial one-on-one contests and taking 14 intercept marks for the game.", "Their captain led from the front with 22 disposals and eight tackles, and kicked the go-ahead goal from a tight angle midway through the last term."],
    p3: ["For Hawthorn, the loss could prove costly. The Hawks now sit ninth, level on points with eighth, and face a tough final round against an in-form opponent.", "Their midfield had the better of the clearances, but inaccurate kicking for goal, including five behinds in the third quarter, left the door open for the Giants."],
    h2b: 'The run home',
    p4: ["The Giants move to within a game of the top eight with one round remaining and will need other results to go their way.", "Every AFLW match is streaming live and on demand on Kayo, with full replays available straight after the siren."] },

  roos: { sp: 'AFLW', eb: 'AFLW', sb: 'Round 9: North Melbourne 9.8 (62) d Essendon 1.4 (10)', t: "Roos run riot: Riddell stars in 52-point demolition of Bombers", alts: ["Roos roar clear: Garner stars in 52-point win over Bombers", "Roos roar clear: Garner stars in 52-point win"], img: 'nm_s3', by: 'Ellie Park', ago: '18 Oct', read: '3m read',
    lead: "North Melbourne produced their most complete performance of the season, crushing Essendon by 52 points to stay on top of the AFLW ladder.",
    p1: ["The Kangaroos kicked the first five goals of the match and never looked back, holding the Bombers to a single goal for the afternoon in a dominant display of pressure and ball movement.", "Ash Riddell was everywhere, collecting 31 disposals and 10 clearances, while Jasmine Garner kicked three goals and set up two more in another best-on-ground contender performance."],
    h2a: 'Midfield masterclass',
    p2: ["North won the clearance count 38-19 and had 62 inside-50 entries to Essendon’s 21, numbers that underlined just how one-sided the contest was from the opening bounce.", "Riddell and Garner have now combined for more than 1,000 disposals across the season, and the pair’s ability to win the ball and use it well continues to set North apart from the rest of the competition."],
    p3: ["Essendon battled hard but could not match the intensity. The Bombers had just two scoring shots in the first half and their young midfield struggled to win first possession at stoppages.", "Their coach was left to focus on the positives, including a strong debut from a first-year defender who took six marks against the reigning premiers."],
    h2b: 'Minor premiership in sight',
    p4: ["North’s coach said the result was pleasing but warned against complacency, noting that his side had lost a preliminary final last season after finishing on top. The club will rest two players with minor soreness ahead of the final round, with an eye firmly on the finals series.", "The win leaves North two games clear on top with one round to play, putting the Kangaroos within touching distance of another minor premiership.", "Watch the full replay and the best of Riddell and Garner in the AFLW highlights on Kayo."] },

  jokic: { sp: 'NBA', eb: 'NBA', sb: 'Denver Nuggets injury update', t: "Nuggets injury blow: Jokic faces six-week wait after knee sprain", alts: ["Nuggets injury blow: Jokic faces six-week wait"], img: 'nm_s1', by: 'Kayo Staff', ago: '16 Oct', read: '2m read',
    lead: "Denver will be without Nikola Jokic for around six weeks after scans confirmed a sprain to his left knee, a major blow to the Nuggets’ start to the season.",
    p1: ["The three-time MVP went down awkwardly while contesting a rebound late in the third quarter of Denver’s win over Phoenix and walked straight to the locker room, favouring his left leg.", "The club confirmed on Thursday that an MRI had ruled out structural damage, but said Jokic would be reassessed in four to six weeks."],
    h2a: 'A huge hole to fill',
    p2: ["Jokic has been the engine of Denver’s offence for close to a decade and was averaging a triple-double through the opening weeks of the season.", "Without him, the Nuggets will lean more heavily on their guards to create, while the backup centre spot becomes one of the most important roles on the roster. Denver’s offensive rating has dropped by more than 15 points per 100 possessions with Jokic on the bench in recent seasons."],
    p3: ["The timing is tough. Denver face a demanding stretch of 14 games in 26 nights, including road trips to Oklahoma City and Minnesota, two of their main rivals in the West.", "A team spokesperson said the medical staff were taking a cautious approach, with the bigger picture firmly on a deep playoff run in April and May."],
    h2b: 'What it means',
    p4: ["League sources expect Denver to explore the market for a veteran big man on a short-term deal to help cover the absence.", "Watch every NBA game live on Kayo, with condensed replays available straight after the final buzzer."] },

  tipoff: { sp: 'NBA', eb: 'NBA', sb: 'New season schedule', t: "Countdown is on: NBA locks in October 20 tip-off for new season", alts: ["Countdown is on: NBA locks in tip-off for new season", "Countdown is on: NBA locks in October 20 tip-off", "Countdown is on: NBA locks in tip-off"], img: 'nm_s4', fig: ['mi_lakers', "The Lakers open their season at home on opening night."], by: 'Kayo Staff', ago: '18 Oct', read: '2m read',
    lead: "The NBA has confirmed the new season will tip off on October 20, with a blockbuster opening-night double-header headlined by the Lakers.",
    p1: ["The league released the full 1,230-game schedule on Wednesday, with the regular season running until mid-April before the Play-In Tournament and playoffs.", "Opening night features the reigning champions raising their banner in the early game, before the Lakers host a Western Conference rival in Los Angeles."],
    h2a: 'Christmas Day and the NBA Cup',
    p2: ["The traditional Christmas Day slate will feature five games, while the NBA Cup returns in November with group-stage games played on Tuesday and Friday nights.", "The knockout rounds of the Cup will be played in December, with the semi-finals and final staged in Las Vegas for a third straight year."],
    p3: ["For Australian fans, the schedule means plenty of morning viewing. More than 20 Australians are expected to feature on opening-night rosters, and Kayo will stream games live every day of the season.", "Teams will start training camps in late September, with pre-season games running through the first half of October."],
    h2b: 'Storylines to watch',
    p4: ["The league also confirmed a revamped broadcast calendar, with more weekend afternoon games scheduled in the United States that land in prime morning viewing windows for fans in Australia and New Zealand. Ticket sales for opening week are already tracking ahead of last season, according to league officials.", "Expect plenty of attention on the MVP race, a crowded Western Conference and a new wave of rookies after one of the deepest drafts in years.", "Every game of the new season is live on Kayo. Set your reminders now so you never miss tip-off."] },

  allstar: { sp: 'NBA', eb: 'NBA', sb: 'Trade rumours', t: "‘Actions speak louder’: Angry All-Star breaks silence on bombshell", alts: ["‘Actions speak louder’: All-Star breaks silence"], img: 'mi_sq1', by: 'Kayo Staff', ago: '1m ago', read: '3m read',
    lead: "An Eastern Conference All-Star has hit back at reports he wants out of his club, telling reporters his effort on the floor should answer any questions about his commitment.",
    p1: ["The guard was asked about a report that he had privately raised concerns over the direction of the franchise after a slow start to the season.", "He declined to address the report directly, but made it clear he was frustrated that the story had surfaced in the middle of a road trip, and said actions would speak louder than anything he could say at a podium."],
    h2a: 'Front office stays quiet',
    p2: ["The club’s front office has not commented publicly, although a team source told Kayo there had been no trade request and that the player remained a core part of their long-term plans.", "Rival executives are watching closely. Several Western Conference teams with cap flexibility are understood to have asked about his availability in recent weeks, according to league sources."],
    p3: ["On the court, the guard responded in the best way possible, scoring 34 points with eight assists in a road win the same night, including 14 in the fourth quarter.", "His coach praised his focus and said the group had rallied around their star after a difficult few days."],
    h2b: 'Deadline looms',
    p4: ["The report has sparked plenty of debate among fans and former players, with some suggesting the club’s slow start had created frustration across the whole locker room, not just with one player. Others pointed out that the team remains well placed in the standings despite their inconsistent form.", "With the trade deadline in February, the speculation is unlikely to go away any time soon, especially if results do not improve.", "Watch every NBA game live on Kayo, plus daily highlights and analysis."] },

  celtics: { sp: 'NBA', eb: 'NBA', sb: 'Celtics 118-112 Lakers', t: "Celtics outlast Lakers in TD Garden classic", alts: ["Celtics outlast Lakers in classic"], img: 'mi_lakers', fig: ['nm_s4', "The Lakers’ backcourt kept them in the contest until the final minute."], by: 'Kayo Staff', ago: '3h ago', read: '3m read',
    lead: "Boston edged the Lakers 118-112 in an instant classic at TD Garden, renewing one of the NBA’s great rivalries with a finish worthy of the history.",
    p1: ["The lead changed hands 21 times and neither side led by more than nine points, with the result in doubt until Boston forced a turnover on the Lakers’ final possession.", "Jayson Tatum finished with 36 points and 11 rebounds, hitting the go-ahead three-pointer with 41 seconds left after the Lakers had erased an eight-point deficit midway through the fourth."],
    h2a: 'Lakers fight to the end',
    p2: ["The visitors were superb in the third quarter, shooting 64 per cent from the field to take a five-point lead into the final period behind 31 points from their star guard.", "But Boston’s defence tightened late, holding the Lakers to two field goals in the last four minutes and winning the battle on the offensive glass."],
    p3: ["The Celtics improved to 15-6 and remain on top of the Eastern Conference, while the Lakers fell to 12-9 and sit seventh in a congested Western Conference.", "Both coaches spoke afterwards about the playoff atmosphere, with the Boston crowd on its feet for most of the final quarter."],
    h2b: 'Next up',
    p4: ["Boston’s bench outscored the Lakers’ reserves 38-19, with a second-year guard hitting four three-pointers in the second quarter to keep the hosts in touch while their starters rested. The Celtics have now won 11 of their past 13 home games against Western Conference opponents.", "Boston host Milwaukee on Friday, while the Lakers continue their five-game road trip in New York.", "Watch the full replay and extended highlights of this one on Kayo."] },

  beardman: { sp: 'Cricket', eb: 'Test Cricket', sb: 'Second Test, day two', t: "Beardman gets Smith as England fight back on day two", alts: ["Beardman gets Smith!"], img: 'mi_st1', by: 'Kayo Staff', ago: '1h ago', read: '4m read',
    lead: "Young England quick Beardman removed Steve Smith in a fiery spell after tea as the tourists fought back on day two of the second Test in Adelaide.",
    p1: ["Australia were cruising at 3-241 and Smith was well set on 87 when Beardman, playing just his third Test, angled one back in under the lights and found the inside edge on to the stumps.", "The wicket sparked a collapse of 5-38 as England’s attack made the most of the pink ball in the twilight session, with Australia eventually bowled out for 312."],
    h2a: 'The spell that changed the day',
    p2: ["Beardman bowled seven overs straight after the break, generating sharp pace and late movement, and finished with 4-71 in what was comfortably the best performance of his young career.", "His captain had kept him back for the second new ball, and the decision paid off when he struck twice in his first over with it to end Australia’s hopes of a 400-plus total."],
    p3: ["Smith’s 87 was still the cornerstone of Australia’s innings. He had batted for almost five hours and looked untroubled until the delivery that dismissed him.", "England reached 1-46 at stumps, trailing by 266 runs, after Australia’s quicks made an early breakthrough under the lights."],
    h2b: 'Day three preview',
    p4: ["Beardman was handed his Test cap only three weeks ago after a breakout county season, and England’s selectors were rewarded for their faith. He has now taken 11 wickets in his first three Tests at an average under 25, and his ability to bowl quickly late in the day has given England a different dimension.", "The third day shapes as crucial, with the pink ball expected to do plenty in the evening session once again.", "Watch every ball of the Test series live on Kayo, with no ad breaks during play."] },

  u19: { sp: 'Cricket', eb: 'Cricket', sb: 'Under-19 World Cup', t: "Young Aussie star makes history at Under-19 World Cup", alts: ["Young Aussie star makes history!", "Young Aussie star makes history on Test debut"], img: 'mi_v3', pos: 'center 25%', fig: ['mi_v1', "Australia’s attack backed up the batting effort to seal a big win."], by: 'Kayo Staff', ago: '2h ago', read: '3m read',
    lead: "Australian teenager Harry Dunstan has become the youngest player from his country to score a century at an Under-19 World Cup.",
    p1: ["The 16-year-old opener hit 121 from 109 balls, including 14 fours and three sixes, to lead Australia to a 94-run win and a place in the Super Six stage.", "Dunstan came to the crease with Australia under pressure at 1-4 in the second over, but batted with remarkable composure to steer the innings through to the 46th over."],
    h2a: 'A star in the making',
    p2: ["Dunstan was the leading run scorer in his state’s under-19 championships last summer and was already on the radar of Big Bash League clubs before the tournament.", "His coach described him as one of the most mature young batters he had worked with, praising his ability to adapt his game to the conditions."],
    p3: ["Australia’s bowlers then did the job with the ball, with the left-arm quick taking 4-28 as the opposition were bowled out for 186 in reply.", "The win sets up a crucial Super Six clash with India, the tournament favourites, later this week."],
    h2b: 'Path to the top',
    p4: ["Dunstan’s innings included a 104-run partnership for the fourth wicket, the highest of the tournament so far, and his strike rate never dipped below 100 once he passed fifty. Selectors from his home state were in attendance, and he is expected to be fast-tracked into a Second XI squad when he returns home.", "Recent Under-19 World Cups have been a reliable pathway to the senior team, with several current Test players graduating from the tournament.", "Catch highlights from the Under-19 World Cup on Kayo, plus every international match played in Australia this summer."] },

  tennis: { sp: 'Tennis', eb: 'Tennis', sb: 'Australian Open, fourth round', t: "Teen wildcard stuns top seed to book a dream spot in first Grand Slam quarter-final", img: 'mi_v2', pos: 'center 20%', by: 'Ellie Park', ago: '1h ago', read: '3m read',
    lead: "Australian wildcard Ava Collins has produced the upset of the tournament, beating the world No.1 in three sets to reach her first Grand Slam quarter-final.",
    p1: ["The 17-year-old from Brisbane won 6-4 3-6 7-5 on Rod Laver Arena, breaking serve in the final game of the match to send the home crowd into delirium.", "Collins, ranked outside the top 150 at the start of the year, had never won a main-draw match at a major before this fortnight."],
    h2a: 'Nerves of steel',
    p2: ["After dropping the second set, Collins fell behind 3-1 in the decider but refused to go away, saving two break points at 4-5 before breaking back with a stunning forehand winner down the line.", "She finished with 38 winners and won 81 per cent of points behind her first serve, numbers that would not look out of place for a seasoned top-10 player."],
    p3: ["The defeat is a shock for the top seed, who had not dropped a set on her way to the fourth round and was the favourite for the title.", "Collins will now face the eighth seed for a place in the semi-finals, with the match expected to be scheduled in the night session."],
    h2b: 'The rise continues',
    p4: ["Collins’s coach, who has worked with her since she was 11, said the teenager’s calmness under pressure had always been her greatest strength, and that she had prepared for this kind of occasion with long sessions on match-court style practice in Brisbane over the summer.", "Her run will lift her into the top 80 when the new rankings are released, guaranteeing a place in the main draw at the next majors.", "Watch highlights and the best of the Australian summer of tennis on Kayo."] },

  madueke: { sp: 'Football', eb: 'Premier League', sb: 'Madueke makes the difference', t: "Madueke strikes late as Arsenal edge Forest", alts: ["Madueke strikes late"], img: 'nm_c2_lg', by: 'Kayo Staff', ago: '18 Oct', read: '3m read',
    lead: "Noni Madueke struck in the 80th minute as Arsenal beat Nottingham Forest 1-0 at the City Ground to stay in touch at the top of the Premier League.",
    p1: ["It was far from a vintage display from the Gunners, who were frustrated for long periods by a disciplined Forest side that defended deep and looked dangerous on the counter.", "The breakthrough finally came when Madueke cut inside from the right and curled a left-footed shot into the far corner, giving the goalkeeper no chance."],
    h2a: 'Forest frustrate',
    p2: ["Forest had the better of the first half and twice went close through their centre-forward, who forced a sharp save from David Raya and then headed just wide from a corner.", "Arsenal improved after the break and dominated possession, but struggled to create clear chances against Forest’s compact back five until Madueke produced his moment of quality."],
    p3: ["The winger has now been directly involved in six goals in his past eight league games, and his manager praised his growing influence on the right side of the attack.", "Arsenal saw out the final 10 minutes comfortably, with their defence limiting Forest to one late half-chance."],
    h2b: 'Table watch',
    p4: ["Arsenal have now won five of their past six league matches away from home, a run that has helped them recover from a slow start to the season. Their manager made three changes at half-time and the switch to a more direct approach in the second half gave Forest’s back line far more to think about.", "The win moves Arsenal back to within two points of the leaders, while Forest remain in mid-table.", "Watch extended highlights and every Premier League goal on Kayo."] },

  brighton: { sp: 'Football', eb: 'Premier League', sb: 'Brighton 5-0 Crystal Palace', t: "Derby demolition: Brighton smash Palace 5-0 as Gómez scores stunner", alts: ["Derby demolition: Brighton hit Palace for five", "Derby demolition: Brighton smash Palace 5-0"], img: 'nm_s5', fig: ['sp_1', "Brighton’s players celebrate one of their five goals at the Amex."], by: 'Kayo Staff', ago: '18 Oct', read: '3m read',
    lead: "Brighton produced a derby performance their fans will never forget, thrashing Crystal Palace 5-0 at the Amex as Diego Gómez scored a stunning long-range goal.",
    p1: ["The Seagulls were 2-0 up inside 20 minutes and in total control by half-time, with Palace unable to cope with their pace and movement in the final third.", "Gómez’s strike, a dipping volley from 30 yards early in the second half, was the pick of the goals and sent the home fans into raptures."],
    h2a: 'Total control',
    p2: ["Brighton had 64 per cent of possession and 23 shots, and could have scored even more but for a string of fine saves from the Palace goalkeeper.", "The hosts pressed high from the first whistle, winning the ball back in Palace’s half 14 times, and three of their goals came directly from turnovers."],
    p3: ["For Palace, it was a chastening afternoon. They failed to register a shot on target until the 78th minute and their defence, so solid in recent weeks, was repeatedly opened up.", "It is Brighton’s biggest win over their M23 rivals in the Premier League era and lifts them into the top six."],
    h2b: 'Bragging rights',
    p4: ["The atmosphere at the Amex was electric from the opening minutes, with the home supporters greeting each goal louder than the last. Brighton’s head coach said afterwards that he wanted his players to enjoy the moment, but to remember that the performance level, not the scoreline, was what mattered most for the rest of the season.", "The two clubs meet again at Selhurst Park later in the season, but the bragging rights belong firmly to Brighton for now.", "Watch all five goals and the full match replay on Kayo."] },

  derby: { sp: 'Football', eb: 'Premier League', sb: 'Arsenal 1-0 Chelsea', t: "Late goal seals derby win as home fans erupt", img: 'vd_0', by: 'Kayo Staff', ago: '12m ago', read: '3m read',
    lead: "A stoppage-time winner sent the Emirates into raptures as Arsenal edged Chelsea 1-0 in a tense London derby.",
    p1: ["For 90 minutes the derby had been a battle of nerves. Chelsea defended deep and compact, Arsenal probed without reward, and both goalkeepers were rarely tested in a first half short on clear chances.", "The breakthrough finally came in the 93rd minute. A recycled corner was swung back into the box and a substitute rose highest at the back post, sending a looping header over the goalkeeper and into the far corner."],
    h2a: 'The Emirates erupts',
    p2: ["The stadium shook. Players piled into the corner in front of the North Bank, and the bench emptied onto the touchline as the home fans celebrated a first derby win of the season.", "It was a fitting reward for a side that kept its shape and its patience, even as the clock ticked towards a draw that would have felt like two points dropped."],
    p3: ["Chelsea will feel hard done by. Their best spell came early in the second half, when a curling effort from the edge of the area clipped the crossbar and a goalmouth scramble was cleared off the line.", "The result keeps Arsenal in the title race, while Chelsea remain in the top six with a home game against Everton up next."],
    h2b: 'Set-piece specialists',
    p4: ["Arsenal have now scored more goals from set pieces than any other side in the league this season, and once again it was a dead-ball routine that made the difference.", "Watch the winning goal and full highlights on Kayo."],
    next: { t: 'Next derby', meta: ['EPL', '27 Dec 2026', 'Stamford Bridge'], teams: [['tm_che', 'Chelsea', '$2.80'], ['tm_ars', 'Arsenal', '$2.45']], go: 'scores-football' } },

  calvert: { sp: 'Football', eb: 'Premier League', sb: 'Manchester United 1-1 Leeds United', t: "United denied: Calvert-Lewin rescues Leeds in 1-1 draw", alts: ["Calvert-Lewin cancels out Mbeumo in Leeds draw", "United denied: Calvert-Lewin rescues Leeds"], img: 'nm_s6', by: 'Kayo Staff', ago: '18 Oct', read: '2m read',
    lead: "Dominic Calvert-Lewin headed a late equaliser as Leeds came from behind to snatch a 1-1 draw against Manchester United at Old Trafford.",
    p1: ["Bryan Mbeumo had given United the lead early in the second half with a composed finish after a swift counter-attack, and the hosts looked set to hold on for a third straight home win.", "But Leeds kept pushing and their persistence paid off in the 84th minute, when Calvert-Lewin rose above two defenders to meet a deep cross from the left."],
    h2a: 'United frustrated',
    p2: ["United had chances to put the game to bed. They hit the woodwork twice and saw a penalty appeal waved away after a VAR check, leaving the home crowd frustrated at the final whistle.", "Their manager pointed to the missed opportunities as the difference, with United registering 19 shots to Leeds’ eight."],
    p3: ["For Leeds, the point is a valuable one in their fight to stay clear of the bottom three. Calvert-Lewin has now scored in three of his past four matches.", "The newly promoted side defended bravely, with their goalkeeper making six saves to keep them in the contest."],
    h2b: 'Next up',
    p4: ["Leeds supporters, who filled the away end at Old Trafford, stayed long after the final whistle to celebrate with their players. Calvert-Lewin, signed in the off-season after an injury-hit final year at his previous club, has quickly become a fan favourite with his aerial threat and work rate leading the line.", "United travel to the south coast next weekend, while Leeds host a top-six side at Elland Road.", "Watch both goals and the full replay on Kayo."] },

  klopp: { sp: 'Football', eb: 'Premier League', sb: 'Liverpool', t: "Jürgen Klopp announces decision to step down as Liverpool manager", alts: ["Jürgen Klopp announces decision to step down"], img: 'cp_18', pos: 'center 30%', fig: ['nm_top_m1', "Klopp led Liverpool to every major trophy during his time at Anfield."], by: 'Mike Stencil', ago: '1h ago', read: '4m read',
    lead: "Jürgen Klopp has announced he will step down as Liverpool manager at the end of the season, bringing the curtain down on one of the most successful eras in the club’s history.",
    p1: ["The German revealed the news in an interview released by the club, explaining that he was running out of energy and that it was the right time for a new voice to lead the team.", "Klopp arrived at Anfield in October 2015 and transformed Liverpool into one of the most feared sides in Europe, built on relentless pressing and attacking football."],
    h2a: 'A trophy-laden reign',
    p2: ["Under Klopp, Liverpool won the Champions League in 2019 and ended a 30-year wait for a league title in 2020, along with the FA Cup, League Cup, UEFA Super Cup and FIFA Club World Cup.", "He also guided the club to three Champions League finals and rebuilt the squad on the fly after a difficult 2022-23 campaign."],
    p3: ["The announcement stunned supporters, with the club in contention on several fronts. Klopp said he had informed the club’s owners months earlier, giving them time to plan for his successor.", "Former players were quick to pay tribute, many describing him as the manager who restored the club’s belief and connected the team with its fans again."],
    h2b: 'Who comes next?',
    p4: ["The club confirmed that his backroom staff would also depart at the end of the campaign, meaning a significant reshuffle behind the scenes. Supporters have already started planning farewell tributes for his final home game at Anfield, which is expected to be an emotional afternoon.", "Attention now turns to the search for a successor, with the club expected to move quickly once the season ends.", "Watch the full Klopp tribute and every Premier League match on Kayo."] },

  psgbarca: { sp: 'Football', eb: 'Champions League', sb: 'Paris Saint-Germain vs Barcelona', t: "PSG vs Barcelona: European heavyweights collide", alts: ["Barcelona face crucial PSG clash in the Champions League", "Barcelona vs PSG: Yamal and Koundé ready for European heavyweights", "Barcelona vs PSG: Preview"], img: 'nm_c2_m3', fig: ['mi_hero', "Barcelona arrive in Paris with a perfect record in the league phase."], by: 'Mike Stencil', ago: '18 Oct', read: '3m read',
    lead: "Paris Saint-Germain and Barcelona meet at the Parc des Princes on Wednesday in the standout fixture of the Champions League league phase.",
    p1: ["Barcelona have won all three of their European matches so far, scoring 11 goals and conceding just twice, and a result in Paris would put them on course for a top-eight finish and automatic qualification for the last 16.", "PSG have been inconsistent at home and sit 14th in the league phase table, making this a pivotal night for the French champions."],
    h2a: 'Yamal in the spotlight',
    p2: ["All eyes will be on Lamine Yamal, who has been directly involved in nine goals this season and continues to break records for his age.", "Jules Koundé is expected to start at right-back after recovering from a minor knock, giving Barcelona a settled back four for one of their toughest away trips of the season."],
    p3: ["PSG’s midfield trio has been the key to their best performances, and they will need to win the battle in the middle of the park to give their front three the service they need.", "These two clubs have met 15 times in Europe, with Barcelona holding a narrow edge in the head-to-head record."],
    h2b: 'Team news',
    p4: ["The match is also a chance for Barcelona’s young core to prove themselves on one of Europe’s biggest stages. Several of their starting XI are under 23, and their coach has spoken about the importance of experiences like this for a group that is still learning to win away from home.", "PSG have a near fully fit squad to choose from, while Barcelona remain without a first-choice centre-back, who is still recovering from a hamstring injury.", "Watch every Champions League match live on Kayo, plus highlights and analysis straight after the final whistle."] },

  psgcity: { sp: 'Football', eb: 'Champions League', sb: 'Paris Saint-Germain 3-1 Manchester City', t: "PSG delivers a harsh reality check to City in Champions League", alts: ["PSG delivers a harsh reality check to City", "PSG deliver harsh reality check to City", "PSG vs Man City: Extended highlights"], img: 'sp_4', fig: ['mi_art2', "City celebrated a Champions League title in 2023 but were second best in Paris."], by: 'Kayo Staff', ago: '5m ago', read: '3m read',
    lead: "Paris Saint-Germain produced their best European performance of the season to beat Manchester City 3-1 and leave Pep Guardiola’s side with work to do in the league phase.",
    p1: ["The hosts were relentless from the first whistle, pressing City high up the pitch and scoring twice in the opening 25 minutes as the visitors struggled to play through the press.", "City pulled one back before half-time through a well-worked team goal, but PSG restored their two-goal cushion midway through the second half with a sweeping counter-attack."],
    h2a: 'Paris pressure',
    p2: ["PSG won possession in the final third 11 times in the first half, their highest tally in a Champions League match this season, and City’s usually reliable build-up looked rushed and uncomfortable.", "Their young wide players were outstanding, repeatedly isolating City’s full-backs and delivering the kind of intensity that has been missing from their domestic form."],
    p3: ["For City, it was a rare off night in Europe. They had 62 per cent of possession but created few clear chances, and their defence was exposed on the counter for the third goal.", "The defeat leaves them outside the top eight with three rounds of the league phase remaining."],
    h2b: 'What’s next',
    p4: ["PSG’s coach was full of praise for his players’ intensity and said the result showed what his group is capable of when they play with discipline and belief. City’s manager, meanwhile, was left to reflect on a defeat that ended their long unbeaten run in Champions League away matches.", "City return to Premier League action at the weekend, while PSG face a Ligue 1 clash before their next European trip.", "Watch the extended highlights and every goal on Kayo."] },

  uclqf: { sp: 'Football', eb: 'Champions League', sb: 'Quarter-final draw', t: "Champions League quarter-final draw: Real Madrid face Bayern again", alts: ["Quarter-final draw: Real Madrid face Bayern again", "Champions League draw: Real Madrid and Bayern meet again"], img: 'mi_art1', fig: ['mi_sv2', "Real Madrid will host the first leg at the Santiago Bernabéu."], by: 'Mike Stencil', ago: '2h ago', read: '3m read',
    lead: "Real Madrid and Bayern Munich will meet in the Champions League quarter-finals for the third time in five seasons after Friday’s draw in Nyon.",
    p1: ["The first leg will be played at the Santiago Bernabéu, with the return fixture at the Allianz Arena a week later. The winner will face either Manchester City or Inter in the semi-finals.", "It is the most-played fixture in the history of the competition, and the two clubs have produced a string of classics in recent years."],
    h2a: 'The full draw',
    p2: ["Manchester City were drawn against Inter in a repeat of the 2023 final, while Tottenham face Napoli and Arsenal take on Paris Saint-Germain in the other quarter-finals.", "The quarter-final first legs will be played in early April, with the final scheduled for the end of May."],
    p3: ["Madrid head into the tie in strong form, unbeaten in 12 matches across all competitions. Bayern have been just as impressive, scoring 30 goals in their past eight games.", "City remain the side most rivals would prefer to avoid, having scored in every knockout match they have played in the competition since 2022."],
    h2b: 'Dates to circle',
    p4: ["Tottenham’s tie with Napoli will see two of the competition’s surprise packages go head to head, with both clubs reaching the last eight for the first time in several years. Arsenal and Paris Saint-Germain met in last season’s semi-finals, adding extra edge to a rematch that many neutrals have circled.", "Tickets for the quarter-final ties are expected to sell out within hours, with both legs of Madrid against Bayern already being billed as the tie of the round.", "Watch every Champions League knockout match live on Kayo."] },

  realroma: { sp: 'Football', eb: 'Champions League', sb: 'Real Madrid 4-3 Roma', t: "Real Madrid beat Roma 4–3 in a seven-goal encounter", alts: ["Real Madrid beat Roma 4-3 in a seven-goal encounter", "Late winner sends Real Madrid top of the league phase", "Late winner sends Madrid top"], img: 'nm_c2_s1', fig: ['cp_15', "Madrid’s players celebrate the late winner in front of their fans."], by: 'Kayo Staff', ago: '14 Oct', read: '3m read',
    lead: "Real Madrid survived a remarkable fightback from Roma to win 4-3 at the Santiago Bernabéu and move to the top of the Champions League league phase.",
    p1: ["Madrid looked to be cruising at 3-0 after 55 minutes, with Jude Bellingham, Kylian Mbappé and Vinícius Júnior all on the scoresheet.", "But Roma scored three times in 17 minutes to silence the Bernabéu, before a late header from a set piece settled one of the wildest nights of the European season."],
    h2a: 'Roma refuse to quit',
    p2: ["The Italians’ comeback started with a deflected strike from the edge of the box and gathered pace when Madrid’s defence switched off twice in quick succession.", "Their substitutes changed the game, adding pace and energy down the flanks as Madrid tired after an intense opening hour."],
    p3: ["Madrid’s winner came in the 88th minute. A corner was flicked on at the near post and a defender arrived unmarked to head in from close range, sparking wild celebrations.", "Bellingham was named player of the match after a goal, an assist and a commanding display in midfield."],
    h2b: 'Table',
    p4: ["The comfortable win Madrid looked set for would have been a statement result, and the late collapse will concern their coaching staff. Madrid have now conceded three goals in a European home match for the first time in more than a decade, and defensive organisation from set pieces and transitions will be a focus on the training ground this week.", "The result lifts Madrid to 12 points from four matches, while Roma remain in the play-off places.", "Watch all seven goals and the full match replay on Kayo."] },

  clasico: { sp: 'Football', eb: 'LaLiga', sb: 'Real Madrid 2-1 Barcelona', t: "Real Madrid edge Barcelona in El Clásico to reclaim top spot", alts: ["Real Madrid edge Barcelona in El Clásico", "El Clásico: Extended highlights", "Real Madrid vs Barcelona: Live reaction"], img: 'sp_15', pos: 'center 30%', fig: ['sp_18', "Barcelona pushed for an equaliser but could not break Madrid down late."], by: 'Kayo Staff', ago: '1h ago', read: '3m read',
    lead: "A late strike at the Santiago Bernabéu settled a fiery Clásico as Real Madrid beat Barcelona 2-1 to move two points clear at the top of LaLiga.",
    p1: ["The match was finely poised at 1-1 heading into the final 10 minutes, after Barcelona had cancelled out Madrid’s first-half opener with a fine team goal early in the second half.", "Madrid’s winner came from a sweeping move down the left, finished first time from the edge of the area to send the Bernabéu wild."],
    h2a: 'Intensity from the start',
    p2: ["It was a match played at a ferocious tempo, with 31 fouls and seven yellow cards as both sides fought for control of midfield.", "Vinícius Júnior was a constant threat down the left, and Jude Bellingham’s energy in midfield set the tone for the home side."],
    p3: ["Barcelona had their chances. Lamine Yamal hit the post with a curling effort just before half-time, and the visitors dominated possession for long spells after the break.", "Their coach will rue the defensive lapse for the winner, with Barcelona caught short of numbers as they pushed for a second goal."],
    h2b: 'Title race',
    p4: ["The match was watched by a crowd of more than 78,000, with tickets for the fixture among the most sought after in world football. Madrid’s coach rotated two positions from midweek, and both changes made an impact, with the substitute midfielder involved in the build-up to the winning goal and the replacement full-back keeping Barcelona’s wingers quiet.", "Madrid now hold a two-point lead at the top, with Barcelona second and Atlético Madrid four points further back.", "Watch the extended highlights and every LaLiga match live on Kayo."] },

  interderby: { sp: 'Football', eb: 'Serie A', sb: 'Inter 2-1 AC Milan', t: "Lautaro double settles Derby della Madonnina as Inter go top", alts: ["Inter vs Milan: Lautaro leads the derby celebrations", "Lautaro: Both derby goals"], img: 'sp_6', fig: ['vd_8', "Lautaro Martínez celebrates his second goal at San Siro."], by: 'Kayo Staff', ago: '1h ago', read: '3m read',
    lead: "Inter captain Lautaro Martínez struck twice as the Nerazzurri beat AC Milan 2-1 at San Siro to move clear at the top of Serie A.",
    p1: ["Lautaro opened the scoring midway through the first half, sweeping home a low cross from the right, and doubled the lead early in the second half with a powerful header from a corner.", "Milan responded with a fine individual goal from their winger to set up a nervous final 20 minutes, but Inter held firm to claim the derby bragging rights."],
    h2a: 'A captain’s performance',
    p2: ["The Argentine has now scored in four consecutive Milan derbies and moves into the top three of the club’s all-time derby scorers.", "His work rate off the ball was just as important, leading Inter’s press and winning several key duels in the final third."],
    p3: ["Milan created enough chances to take something from the game but were let down by poor finishing, with their striker missing a clear opening in stoppage time.", "The defeat leaves the Rossoneri five points off the top after a frustrating start to the campaign."],
    h2b: 'Top of the table',
    p4: ["Inter’s coach rotated heavily in midweek to keep key players fresh for the derby, and the decision paid off with his side looking sharper in the decisive moments. The Nerazzurri have now won four of their past five league meetings with their city rivals, and their defence has kept clean sheets in seven of their last 10 league matches.", "Inter move two points clear of Napoli at the summit ahead of a busy run of league and European fixtures.", "Watch both Lautaro goals and the full derby highlights on Kayo."] },

  kane: { sp: 'Football', eb: 'Bundesliga', sb: 'Bayern Munich 4-1 Borussia Dortmund', t: "Kane hat-trick fires Bayern six points clear in Der Klassiker", alts: ["Kane’s hat-trick in Munich", "Bayern vs Dortmund: Match highlights"], img: 'vd_7', fig: ['nm_c2_s3', "Bayern’s players celebrate during their dominant win over Dortmund."], by: 'Kayo Staff', ago: '2h ago', read: '3m read',
    lead: "Harry Kane scored a hat-trick as Bayern Munich beat Borussia Dortmund 4-1 at the Allianz Arena to open up a six-point lead at the top of the Bundesliga.",
    p1: ["The England captain opened the scoring from the penalty spot after 12 minutes, added a second with a clinical finish before half-time and completed his hat-trick with a header from a corner early in the second half.", "Dortmund pulled one back through a well-taken counter-attack, but Bayern were rarely troubled and added a fourth late on."],
    h2a: 'Kane in record form',
    p2: ["Kane now has 21 league goals this season and is on track to challenge his own record for goals in a single Bundesliga campaign.", "His link-up play was just as impressive, dropping deep to connect Bayern’s midfield and attack and creating chances for the wingers either side of him."],
    p3: ["Dortmund started brightly and could have taken an early lead, but their defence struggled to contain Bayern’s movement once Kane opened the scoring.", "The defeat leaves Dortmund third, nine points behind the leaders."],
    h2b: 'Title race',
    p4: ["Bayern’s coach was full of praise for his striker after the match, describing Kane’s work rate as the standard for the rest of the squad. The win also extended Bayern’s unbeaten home run in the league to 27 matches, and they have conceded just five goals at the Allianz Arena all season.", "Bayern have now won 10 straight league matches and look firmly in control of the title race heading into the winter break.", "Watch all five goals and the full match replay on Kayo."] },

  mercedes: { sp: 'Motorsport', eb: 'Formula 1', sb: 'Mercedes', t: "Mercedes ‘confrontation’ predicted, lost Lewis Hamilton replacement", alts: ["Mercedes 'confrontation' predicted, lost Lewis Hamilton replacement"], img: 'mi_n43b', by: 'Kayo Staff', ago: '10m ago', read: '3m read',
    lead: "Mercedes are bracing for growing tension inside the team as their young driver pairing settles into life after Lewis Hamilton.",
    p1: ["Hamilton’s move to Ferrari ended a 12-year partnership that delivered six drivers’ titles, and Mercedes have since handed a full-time seat to teenage prospect Andrea Kimi Antonelli alongside George Russell.", "Paddock observers believe it is only a matter of time before the two drivers clash on track, with Antonelli quickly closing the gap to his more experienced teammate in qualifying."],
    h2a: 'A new pecking order',
    p2: ["Russell has assumed the role of team leader and has been the team’s most consistent points scorer, but Antonelli’s raw speed has impressed engineers and caught the attention of rival team bosses.", "A former team principal told Kayo that managing two ambitious drivers in a competitive car is one of the toughest jobs in the sport, and that Mercedes would need clear rules of engagement."],
    p3: ["Mercedes have experience in this area. The team’s management of Hamilton and Nico Rosberg during their title battles remains one of the most famous rivalries in modern Formula 1.", "Team insiders insist the relationship between Russell and Antonelli is respectful, but concede that the stakes will rise if the car becomes a regular race winner."],
    h2b: 'What’s next',
    p4: ["Mercedes’ technical director has also stressed that both drivers will be given equal machinery and equal opportunity, a policy that worked during the team’s most dominant years. The challenge, insiders say, will be keeping that policy in place if a championship is on the line late in the season.", "The next race weekend will be another test of the team’s strategy calls, with both drivers expected to fight for podium places.", "Watch every Formula 1 session live on Kayo, from practice through to the chequered flag."] },

  monaco: { sp: 'Motorsport', eb: 'Formula 1', sb: 'Monaco Grand Prix', t: "Last-lap drama at the Monaco Grand Prix", alts: ["Verstappen Secures Dominant Pole Position Ahead of Monaco Grand Prix", "Last-lap drama at the Monaco Grand Prix: Extended highlights"], img: 'vd_9', fig: ['t10_5', "The field threads its way through the streets of Monte Carlo."], by: 'Kayo Staff', ago: '3h ago', read: '3m read',
    lead: "The Monaco Grand Prix came down to the final lap, with the race leader holding on by just three tenths of a second after a late safety car bunched up the field.",
    p1: ["Max Verstappen started from pole and controlled the race for 70 laps, building a gap of more than eight seconds over the chasing McLaren of Lando Norris.", "But a crash at the Swimming Pool complex brought out the safety car with five laps remaining, wiping out the lead and setting up a two-lap sprint to the flag."],
    h2a: 'Nerves on the restart',
    p2: ["Verstappen nailed the restart and held the inside line through Sainte Dévote, but Norris stayed glued to his gearbox through the tunnel on the final lap.", "The McLaren driver had a look at the chicane but could not get close enough to attempt a move, and crossed the line just behind."],
    p3: ["Behind them, there was drama for the final podium place, with the two Ferraris swapping positions on the penultimate lap after a lock-up at the hairpin.", "The result tightens the championship battle, with the top two now separated by just 11 points."],
    h2b: 'Next race',
    p4: ["Monaco’s tight, twisting streets make overtaking almost impossible, which is why qualifying is so important here. The polesitter has now converted pole into victory in Monte Carlo on three occasions, and his team said the decision to stay out during the safety car rather than pit for fresh tyres was made in a matter of seconds.", "The paddock now heads to Barcelona for the Spanish Grand Prix, where upgrades are expected from several teams.", "Watch the full race replay and every session live on Kayo."] },

  motogp: { sp: 'Motorsport', eb: 'MotoGP', sb: 'Championship race', t: "MotoGP title race goes down to the wire", alts: ["Best overtakes from an epic MotoGP race", "Bagnaia crashes out from the lead"], img: 'sp_32', fig: ['vd_10', "The championship leaders were separated by less than a second at the flag."], by: 'Kayo Staff', ago: '2h ago', read: '3m read',
    lead: "The MotoGP world championship will be decided at the final round after the title contenders traded blows in a dramatic penultimate race.",
    p1: ["The championship leader went into the weekend with a 21-point advantage, but crashed out from the lead on lap 14 after losing the front at the first corner.", "His closest rival took full advantage, winning the race by 0.8 seconds to cut the gap to just four points heading into the final round."],
    h2a: 'An epic race',
    p2: ["The lead changed hands seven times in the opening laps as the leading group of five riders fought wheel to wheel, with several late-braking moves into the hairpin.", "Tyre management proved crucial in the closing stages, with the soft rear tyre starting to fade for those who had pushed hardest early."],
    p3: ["Behind the leaders, the battle for the final podium place went down to the last corner, with a rookie claiming his first premier-class podium after a brave move around the outside.", "Team bosses described it as one of the best races of the season."],
    h2b: 'Showdown set',
    p4: ["Mathematically, three riders remain in contention, although the third-placed rider would need both leaders to fail to score. Teams have already arranged extra testing time on the final-round circuit, and tyre allocation is expected to be a major talking point given how quickly the rear tyre dropped off in the heat this weekend.", "Both title contenders will head to the final round knowing a win would secure the championship.", "Watch every MotoGP race live on Kayo, plus qualifying and the best overtakes."] },

  fury: { sp: 'Boxing', eb: 'Boxing', sb: 'DAZN and Queensberry Promotions', t: "Tyson Fury as top favorite: DAZN and Queensberry confirm landmark deal", alts: ["Tyson Fury as top favorite. DAZN and Queensberry Promotions confirm landmark exclusive global agreement", "McLaren as top favorite: DAZN and Queensberry Promotions confirm landmark exclusive global agreement"], img: 'nm_b_lg', fig: ['mi_bs2', "DAZN already broadcasts many of the sport’s biggest fights."], by: 'Kayo Staff', ago: '1m ago', read: '3m read',
    lead: "DAZN and Queensberry Promotions have confirmed a landmark exclusive global agreement, with Tyson Fury’s future fights set to headline the partnership.",
    p1: ["The deal brings Frank Warren’s Queensberry stable to DAZN worldwide, including some of the biggest names in British and international boxing.", "The streamer and the promotion will work together on a series of major events, with plans for fights in the UK, the Middle East and the United States."],
    h2a: 'What fans can expect',
    p2: ["Queensberry’s roster includes world champions and a deep group of rising contenders across several weight classes, giving DAZN a regular calendar of fight nights.", "Executives from both companies described the agreement as one of the most significant broadcast deals in the sport, with pay-per-view events and regular cards included."],
    p3: ["Fury remains the headline attraction. The former heavyweight champion is expected to return to the ring in the coming months, and any comeback fight would be the centrepiece of the partnership.", "The deal also strengthens DAZN’s position as the home of boxing, with the platform already broadcasting events from several of the sport’s leading promoters."],
    h2b: 'In Australia',
    p4: ["Industry analysts said the partnership reflects a broader shift in how fight fans watch boxing, with more major events moving to streaming platforms that can reach a global audience. The financial terms were not disclosed, but the agreement is understood to run for several years and include options to extend.", "For Australian fans, the agreement means more big fights available to stream, with major events to be shown on Kayo and DAZN.", "Catch every fight and the best boxing highlights on Kayo."] }
};

// Card headline -> article id (with alias index so the article headline matches the card)
(function () {
  const norm = s => String(s || '').toLowerCase().replace(/[‘’'“”"`]/g, '').replace(/&amp;/g, '&').replace(/[^a-z0-9]+/g, ' ').trim();
  const IDX = {};
  Object.entries(KARTS).forEach(([id, a]) => { IDX[norm(a.t)] = id; (a.alts || []).forEach((t, i) => { if (!IDX[norm(t)]) IDX[norm(t)] = `${id}~${i}`; }); });
  // Category / competition label -> closest story
  const CAT = { nrl: 'panthers', nrlw: 'panthers', 'rugby league': 'panthers', 'state of origin': 'panthers', 'nrl premiership': 'panthers',
    afl: 'catslions', 'aussie rules': 'catslions', 'australian rules': 'catslions', 'afl premiership': 'catslions', vfl: 'catslions', aflw: 'roos', 'aflw premiership': 'roos',
    nba: 'jokic', basketball: 'celtics', nbl: 'celtics', wnba: 'celtics', 'eastern conference': 'allstar', 'western conference': 'jokic', 'nba cup': 'tipoff',
    cricket: 'beardman', 'test cricket': 'beardman', bbl: 'u19', odi: 'u19', tennis: 'tennis',
    football: 'madueke', 'premier league': 'madueke', 'priemer leauge': 'madueke', epl: 'madueke', 'fifa world cup': 'madueke', 'champions league': 'psgcity', 'uefa champions league': 'psgcity',
    laliga: 'clasico', 'la liga': 'clasico', 'serie a': 'interderby', bundesliga: 'kane', 'man city': 'psgcity', 'real madrid': 'realroma',
    'formula 1': 'monaco', motorsport: 'monaco', 'motor sport': 'monaco', motorsports: 'monaco', supercars: 'monaco', motogp: 'motogp', boxing: 'fury', mma: 'fury', ufc: 'fury', heavyweight: 'fury', 'riyadh season': 'fury', pbc: 'fury', 'ufc 320': 'fury', 'fight night': 'fury', pfl: 'fury' };
  const KW = [[/afl ?w\b/i, 'roos'], [/\b(test|wicket|century|sixers|thunder skipper|bbl|odi|cricket|ashes|innings|spinner|uncapped quick)\b/i, 'beardman'], [/grand slam|wildcard|\bseed\b|tennis/i, 'tennis'],
    [/motogp|bagnaia|rider/i, 'motogp'], [/hamilton|russell/i, 'mercedes'], [/grand prix|\bpole\b|\bf1\b|ferrari|verstappen|norris|mercedes|supercars|rally|alphatauri|sainz/i, 'monaco'], [/\b(nba|nbl|wnba|lakers|celtics|nuggets|bucks|knicks|cavaliers|curry)\b/i, 'celtics'],
    [/\b(afl|cats|lions|demons|eagles|dockers|giants|hawks|roos|bombers|magpies|swans|geelong|brisbane)\b/i, 'catslions'], [/\b(nrl|storm|broncos|panthers|eels|raiders|souths|origin|bulldogs|halfback)\b/i, 'panthers'],
    [/knockout|\bfight|boxing|fury|joshua|usyk|ufc|ngannou|weigh-in/i, 'fury'],
    [/madrid|barcelona|barça|clásico|yamal|bernabéu|xavi|vinícius|bellingham|atlético|sociedad|la ?liga|tebas|varane|ancelotti/i, 'clasico'], [/\binter\b|milan|serie a|juventus|\broma\b|napoli|lautaro|mourinho/i, 'interderby'],
    [/bayern|\bkane\b|dortmund|bundesliga/i, 'kane'], [/\bpsg\b|paris/i, 'psgbarca'], [/liverpool|klopp|wirtz/i, 'klopp'], [/brighton|palace/i, 'brighton'], [/\bunited\b|leeds|newcastle/i, 'calvert'], [/\bcity\b|champions league/i, 'psgcity'],
    [/\b(goal|derby|arsenal|chelsea|premier|football|soccer|transfer)/i, 'madueke']];
  const SPORT = { Football: 'madueke', AFL: 'catslions', NRL: 'panthers', Cricket: 'beardman', Basketball: 'celtics', NBA: 'jokic', Boxing: 'fury', UFC: 'fury', Motorsport: 'monaco', Tennis: 'tennis',
    'Australian Rules': 'catslions', 'Rugby League': 'panthers', MMA: 'fury', Golf: null };
  const NATIVE = { barca: 'psgbarca~0', ucl: 'uclqf', lomax: 'lomax' };
  // Resolve a clicked card to a story id: exact headline, then category, then headline keywords, then page context
  const GENERIC = new Set(['football', 'opinion', 'columnists', 'big calls', 'category', '']);
  function resolve(title, cat, ctx, cur) {
    const n = norm(title), hit = IDX[n] || IDX[n.replace(/^opinion /, '')];
    if (hit) return hit;
    if (cur && cur !== 'ucl' && NATIVE[cur]) return NATIVE[cur];
    const nc = norm(cat), c = CAT[nc];
    const kw = (KW.find(([re]) => re.test(title)) || [])[1];
    if (c && kw && KARTS[kw].sp === KARTS[c].sp) return kw; // same sport, closer story (e.g. Hamilton -> Mercedes)
    if (c && !GENERIC.has(nc) && c !== 'madueke') return c; // a specific league badge wins
    for (const x of ctx || []) { if (!x) continue; const v = CAT[norm(x)] || SPORT[x]; if (v && v !== 'madueke') return v; } // sport page context (NRL, AFL...)
    for (const [re, id] of KW) if (re.test(title)) return id; // headline keywords (clubs, leagues)
    if (c) return c;
    for (const x of ctx || []) { if (!x) continue; const v = CAT[norm(x)] || SPORT[x]; if (v) return v; }
    return cur === 'ucl' ? 'uclqf' : 'lomax';
  }
  const titleOf = el => { const h = el.matches('li') ? el : el.querySelector('h1,h2,h3,h4,.ttl,.hl,.hnh'); return (h || el).textContent.trim(); };
  const catOf = el => { const c = el.querySelector('.catd,.cat,.sub2,.c,.t2,b.cat'); return c ? c.textContent.trim() : ''; };
  window.KART = { list: KARTS, resolve, norm,
    get(id) { const [k, i] = String(id || '').split('~'); const a = KARTS[k]; if (!a) return null; return Object.assign({ id: k }, a, i != null && a.alts && a.alts[+i] ? { t: a.alts[+i] } : {}); } };

  // Desktop: tag every article card with the story it opens (runs before app.js reads data-art)
  window.addEventListener('click', e => {
    const g = e.target.closest && e.target.closest('#stage [data-go="article"]'); if (!g) return;
    const N = typeof NAV !== 'undefined' ? NAV : {};
    const id = resolve(titleOf(g), catOf(g), [N.comp, N.sport], g.dataset.art === 'derby' ? '' : g.dataset.art);
    g.dataset.art = id;
  }, true);
  // Mobile: same for the cards inside the phone
  window.addEventListener('click', e => {
    const g = e.target.closest && e.target.closest('#mapp [data-a="go"][data-s="art"]'); if (!g) return;
    const v = g.closest('.mview'), p = (v && v._e && v._e.p) || {};
    const id = resolve(/^read full story$/i.test(titleOf(g)) ? '' : titleOf(g), catOf(g), [p.se, p.sp, p.tm], g.dataset.art), k = id.split('~')[0];
    if (KARTS[k] && KARTS[k].native) { g.dataset.art = k; const i = id.split('~')[1]; if (i != null) g.dataset.kh = i; else delete g.dataset.kh; } // native mobile stories keep their own id
    else { g.dataset.art = id; delete g.dataset.kh; }
  }, true);

  // Mobile article view: fill the existing layout with the story's content
  const P = a => a.map(x => `<p>${x}</p>`).join('');
  const bgu = (k, pos) => `background-image:url('img/${k}.jpg');background-position:${pos || 'center'}`;
  function fillMobile(v) {
    if (!v || !v._e || v._e.s !== 'art' || v.dataset.kart) return;
    const q = v._e.p || {}, a = KART.get(q.art); if (!a) return;
    if (a.native) { const h = v.querySelector('article.mart > h1'), x = a.alts && a.alts[+q.kh]; if (h && q.kh != null && x) h.textContent = x; return; }
    const art = v.querySelector('article.mart'); if (!art) return;
    v.dataset.kart = a.id;
    const set = (q, h) => { const el = art.querySelector(q); if (el) el.innerHTML = h; };
    set(':scope > .eb', a.eb); set(':scope > .sb', a.sb || ''); set(':scope > h1', a.t);
    const by = art.querySelector(':scope > .by'); if (by) by.innerHTML = `<span><b>${a.by}</b> from <b>Kayo Sports</b></span><span>${a.ago} · ${a.read}</span>`;
    const hero = art.querySelector(':scope > .mimg.hero'); if (hero) hero.setAttribute('style', bgu(a.img, a.pos));
    const bd = art.querySelector(':scope > .bd'); if (!bd) return;
    const adv = bd.querySelector('.adv'), advH = adv ? adv.outerHTML : '';
    bd.innerHTML = `<p class="l">${a.lead}</p>${P(a.p1)}${advH}<h2>${a.h2a}</h2>${P(a.p2)}${a.fig ? `<div class="mimg" style="${bgu(a.fig[0])}"></div><div class="cap">${a.fig[1]}</div>` : ''}${P(a.p3)}${a.h2b ? `<h2>${a.h2b}</h2>` : ''}${P(a.p4 || [])}`;
    // Related news: three more stories from the same sport
    const rel = related(a, 3);
    let n = art.nextElementSibling; const old = [];
    while (n && n.classList.contains('mli')) { old.push(n); n = n.nextElementSibling; }
    old.forEach((el, i) => { const r = rel[i]; if (!r) return; el.dataset.art = r.id; const c = el.querySelector('.c'), h = el.querySelector('h4'), im = el.querySelector('.mimg');
      if (c) c.textContent = r.eb; if (h) h.textContent = r.t; if (im) im.style.backgroundImage = `url('img/${r.img}.jpg')`; });
  }
  function related(a, n) {
    const all = Object.entries(KARTS).filter(([k]) => k !== a.id).map(([k, x]) => Object.assign({ id: k }, x));
    const same = all.filter(x => x.sp === a.sp), rest = all.filter(x => x.sp !== a.sp);
    return [...same, ...rest].slice(0, n);
  }
  window.KART.related = related;
  const mo = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(nd => { if (nd.nodeType === 1 && nd.classList.contains('mview')) fillMobile(nd); })));
  const watch = () => { const r = document.getElementById('mapp') || document.body; mo.observe(r, { childList: true, subtree: true }); document.querySelectorAll('.mview').forEach(fillMobile); };
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', watch); else watch();
})();
