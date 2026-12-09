// vehicles.js — Departures: fun and historical facts about vehicles, and
// nothing else. Mostly planes and trains; boats now and then, and cars only
// seldom. departures.html is the board they are put up on, and the home page
// keeps a little ticker of today's in its corner (city.js).
//
// mode    Air, Rail, Sea or Road — Road is cars, bikes and buses
// title   what goes on the board, where the destination would be: short
// year    when it happened, for the ticket
// text    the fact, written to stand alone in one to three sentences
//
// Every day's board is five departures: two by air, two by rail, and one off
// the quay or the road. Each pool is dealt as a deck (deck.js), so a fact is
// only seen again once its whole pool has gone by. Road is the smaller part
// of the last pool, so a car turns up only every few days.

const VEHICLE_FACTS = [
  // ---------------- Rail ----------------
  { mode: "Rail", title: "Penydarren", year: 1804, text: "The first steam locomotive to haul a train on rails ran in Wales on 21 February 1804. Richard Trevithick's engine pulled ten tons of iron and seventy men nearly ten miles — partly to settle a bet between two ironmasters." },
  { mode: "Rail", title: "Puffing Billy", year: 1814, text: "Puffing Billy, built around 1814 to haul coal wagons near Newcastle, is the oldest steam locomotive still in existence. It worked for almost fifty years and now sits in London's Science Museum." },
  { mode: "Rail", title: "Locomotion No. 1", year: 1825, text: "The Stockton and Darlington Railway opened in 1825 as the first public railway to use steam locomotives. George Stephenson drove Locomotion No. 1 on the opening day, with a man on horseback riding ahead of it carrying a flag." },
  { mode: "Rail", title: "Rainhill Trials", year: 1829, text: "In 1829 the Liverpool and Manchester Railway held a contest to choose its locomotives. Stephenson's Rocket was the only entrant to finish, won the £500 prize, and its many-tubed boiler became standard on steam engines for as long as they were built." },
  { mode: "Rail", title: "Liverpool–Manchester", year: 1830, text: "The Liverpool and Manchester, opened in 1830, was the first intercity railway run entirely on steam, with timetables and tickets. Its opening day also produced one of the first widely reported railway deaths: MP William Huskisson was struck by Rocket." },
  { mode: "Rail", title: "Edmondson Ticket", year: 1837, text: "Railway tickets used to be handwritten. In the 1830s stationmaster Thomas Edmondson invented the small numbered pasteboard ticket and a press to date-stamp it — a design used in Britain until the 1990s." },
  { mode: "Rail", title: "First Excursion", year: 1841, text: "Thomas Cook's first organised trip was a train ride. On 5 July 1841 he took about 500 temperance campaigners from Leicester to Loughborough for a shilling each, and the package holiday was born." },
  { mode: "Rail", title: "Railway Mania", year: 1846, text: "Britain went railway-mad in the 1840s. In 1846 alone, Parliament passed 272 Acts setting up new railway companies — many of which never laid a single mile of track." },
  { mode: "Rail", title: "Standard Gauge", year: 1846, text: "Most of the world's railways run on rails 4 feet 8½ inches apart, the gauge George Stephenson took from the colliery wagonways of north-east England. Britain made it law for new lines in 1846, and about 55% of the world's track uses it today." },
  { mode: "Rail", title: "Broad Gauge Ends", year: 1892, text: "Isambard Kingdom Brunel built the Great Western Railway to a 7-foot gauge for smoother, faster trains. It lost the gauge war, and over one weekend in May 1892 thousands of workers converted the last 171 miles of it to standard gauge." },
  { mode: "Rail", title: "Metropolitan Line", year: 1863, text: "The world's first underground railway opened in London on 10 January 1863. The Metropolitan Railway ran steam locomotives through its tunnels, fitted to condense their own steam in the tunnels — with only partial success." },
  { mode: "Rail", title: "Golden Spike", year: 1869, text: "America's first transcontinental railroad was finished at Promontory Summit, Utah, on 10 May 1869. A ceremonial golden spike was tapped in, and the telegraph sent a single word to the waiting country: DONE." },
  { mode: "Rail", title: "Air Brake", year: 1869, text: "George Westinghouse patented the railway air brake in 1869, when he was 22. Before it, brakemen had to run along the tops of moving cars, turning a hand wheel on each one." },
  { mode: "Rail", title: "Knuckle Coupler", year: 1873, text: "Eli Janney patented the automatic knuckle coupler in 1873. The old link-and-pin couplers had to be joined by a man standing between two moving cars, and cost countless railroad workers their fingers, hands and lives." },
  { mode: "Rail", title: "Two Noons", year: 1883, text: "Until 1883, American towns kept their own local time, and railroads juggled dozens of them. On 18 November 1883 the railroads switched to four standard time zones — a day known as the Day of Two Noons." },
  { mode: "Rail", title: "Orient Express", year: 1883, text: "The Orient Express first left Paris for Constantinople in 1883. Agatha Christie's Murder on the Orient Express drew on a real event: in 1929 the train was stranded by snow in Turkey for several days." },
  { mode: "Rail", title: "Darjeeling", year: 1881, text: "The Darjeeling Himalayan Railway, opened in 1881, climbs more than 2,000 metres on track just two feet wide, using loops and zigzag reverses to gain height. Its 'toy train' is a UNESCO World Heritage Site." },
  { mode: "Rail", title: "Pilatus", year: 1889, text: "The Pilatus Railway in Switzerland, opened in 1889, is the steepest cog railway in the world, with gradients up to 48%. It uses a special horizontal rack, because an ordinary one could let the cog wheels climb out at that angle." },
  { mode: "Rail", title: "Forth Bridge", year: 1890, text: "Scotland's Forth Bridge, a railway bridge opened in 1890, gave English the phrase 'like painting the Forth Bridge' for a job that never ends. A repaint finished in 2011 used paint expected to last at least 25 years." },
  { mode: "Rail", title: "Schwebebahn", year: 1901, text: "Wuppertal's suspended railway has carried passengers hanging beneath its rails since 1901. In 1950 a circus elephant named Tuffi panicked on a promotional ride, crashed through the side and dropped into the river below — and survived." },
  { mode: "Rail", title: "Glenfinnan Viaduct", year: 1901, text: "The Glenfinnan Viaduct in Scotland, finished in 1901, was one of the first big structures made of mass concrete, with 21 arches curving through the glen. Generations of film fans know it as the Hogwarts Express's route." },
  { mode: "Rail", title: "Grand Central Sky", year: 1913, text: "The ceiling of New York's Grand Central Terminal, opened in 1913, shows the winter constellations — painted back to front. The explanation offered later was that it showed the sky as seen from outside the heavens looking in." },
  { mode: "Rail", title: "Beck's Tube Map", year: 1933, text: "Harry Beck, an engineering draughtsman, drew the London Underground map in his spare time, straightening the lines like an electrical circuit. It was turned down as too radical at first; the 1933 trial print was a hit, and nearly every transit map since follows it." },
  { mode: "Rail", title: "Pioneer Zephyr", year: 1934, text: "On 26 May 1934 the streamlined diesel Pioneer Zephyr ran nonstop from Denver to Chicago — 1,015 miles in about 13 hours — averaging 77 mph. Its 'Dawn-to-Dusk' dash helped end the age of steam in America." },
  { mode: "Rail", title: "Flying Scotsman", year: 1934, text: "On 30 November 1934 the Flying Scotsman became the first steam locomotive officially recorded at 100 mph. It turned 100 in 2023 and is still kept in working order." },
  { mode: "Rail", title: "Mallard", year: 1938, text: "On 3 July 1938 the LNER locomotive Mallard reached 126 mph on a slight downhill near Grantham. It remains the fastest speed ever recorded for a steam locomotive." },
  { mode: "Rail", title: "Big Boy", year: 1941, text: "Union Pacific's 25 Big Boy locomotives, built from 1941, were among the largest steam engines ever made — about 40 metres long with their tenders. One of them, No. 4014, was restored and returned to the main line in 2019." },
  { mode: "Rail", title: "Sleeping Car Porters", year: 1937, text: "The Pullman Company's sleeping-car porters were Black men, often badly paid. Their union, led by A. Philip Randolph, won a contract with Pullman in 1937 — the first by an African American-led union with a major corporation." },
  { mode: "Rail", title: "Penn Station", year: 1963, text: "New York's grand Pennsylvania Station was torn down from 1963. The outrage over its loss led directly to the city's Landmarks Preservation law of 1965, which later saved Grand Central from the same fate." },
  { mode: "Rail", title: "Shinkansen", year: 1964, text: "Japan's Tokaido Shinkansen opened on 1 October 1964, nine days before the Tokyo Olympics. In the decades since, its bullet trains have carried billions of passengers without a single passenger death from a derailment or collision." },
  { mode: "Rail", title: "Mind the Gap", year: 2012, text: "Actor Oswald Laurence recorded one of the Northern line's 'Mind the gap' announcements decades ago. When it was replaced, his widow asked about the old announcement; in 2012 London Underground restored his recording at Embankment station so she could still hear his voice." },
  { mode: "Rail", title: "Nullarbor Straight", year: 1917, text: "The Trans-Australian Railway, finished in 1917, has the longest straight stretch of railway in the world: 478 km across the treeless Nullarbor Plain without a single curve." },
  { mode: "Rail", title: "Seikan Tunnel", year: 1988, text: "The Seikan Tunnel, opened in 1988, carries trains 53.85 km under the Tsugaru Strait between Honshu and Hokkaido, with its lowest point about 240 metres below sea level." },
  { mode: "Rail", title: "Channel Tunnel", year: 1990, text: "When British and French crews broke through the service tunnel under the Channel on 1 December 1990, tunnellers Graham Fagg and Philippe Cozette shook hands through the hole. Its 37.9 km under the sea are the longest undersea stretch of any tunnel." },
  { mode: "Rail", title: "Kingfisher Nose", year: 1997, text: "Early bullet trains made a loud boom as they shot out of tunnels. Engineer Eiji Nakatsu, a birdwatcher, reshaped the 500 Series nose after the beak of the kingfisher, which dives into water with hardly a splash — and the trains got quieter and used less power." },
  { mode: "Rail", title: "Shanghai Maglev", year: 2004, text: "The Shanghai Maglev, the first high-speed commercial magnetic-levitation line, opened in 2004 and ran at up to 431 km/h, covering 30 km to the airport in about 8 minutes. It floats above its guideway and never touches it." },
  { mode: "Rail", title: "Qinghai–Tibet", year: 2006, text: "The Qinghai–Tibet Railway, opened in 2006, crosses the Tanggula Pass at 5,072 metres — the highest railway in the world. Its carriages pump in extra oxygen, and much of it is built on permafrost kept frozen with special cooling pipes." },
  { mode: "Rail", title: "V150", year: 2007, text: "On 3 April 2007 a specially modified French TGV reached 574.8 km/h (357 mph). It is still the fastest any train on ordinary steel wheels has ever gone." },
  { mode: "Rail", title: "Kami-Shirataki", year: 2016, text: "Kami-Shirataki, a tiny station in Hokkaido, had just one regular passenger left: a high-school student. Japan Railways kept it open, timing its trains to her school day, until she graduated in March 2016." },
  { mode: "Rail", title: "Gotthard Base", year: 2016, text: "The Gotthard Base Tunnel under the Swiss Alps opened in 2016. At 57 km it is the world's longest railway tunnel, and the deepest, with up to 2,300 metres of mountain above the trains." },
  { mode: "Rail", title: "L0 Maglev", year: 2015, text: "On 21 April 2015, Japan's L0 Series maglev reached 603 km/h (375 mph) on a test line — the fastest speed ever recorded by a train of any kind." },
  { mode: "Rail", title: "20 Seconds Early", year: 2017, text: "In November 2017 a Tsukuba Express train near Tokyo left a station 20 seconds before its scheduled time. The railway issued a formal apology for 'the severe inconvenience' it had caused." },
  { mode: "Rail", title: "Trans-Siberian", year: 1916, text: "The Trans-Siberian Railway, completed in 1916, runs 9,289 km from Moscow to Vladivostok — the longest railway line in the world. The full journey crosses eight time zones and takes about a week." },

  // ---------------- Air ----------------
  { mode: "Air", title: "Aerial Screw", year: 1489, text: "Leonardo da Vinci sketched an 'aerial screw' in the 1480s: a linen spiral meant to bore its way up into the air. It could never have flown, but it is often called the first design for a helicopter." },
  { mode: "Air", title: "Barnyard Balloon", year: 1783, text: "The first passengers in a hot-air balloon were a sheep, a duck and a rooster, sent up by the Montgolfier brothers at Versailles in September 1783. All three came down alive, and two months later the first humans followed." },
  { mode: "Air", title: "First Free Flight", year: 1783, text: "On 21 November 1783, Pilâtre de Rozier and the Marquis d'Arlandes drifted over Paris in a Montgolfier balloon for about 25 minutes — the first free flight carrying people. They fed the fire with straw and had to put out sparks on the fabric with wet sponges." },
  { mode: "Air", title: "Lilienthal", year: 1896, text: "Otto Lilienthal made around 2,000 glider flights from hills near Berlin in the 1890s, and photographs of him in the air inspired the Wright brothers. He died after a crash in 1896." },
  { mode: "Air", title: "Coin Toss", year: 1903, text: "The Wright brothers tossed a coin to decide who would try first. Wilbur won, but stalled on 14 December 1903, so it was Orville who made the first powered flight three days later." },
  { mode: "Air", title: "Kitty Hawk", year: 1903, text: "The first powered flight, on 17 December 1903, lasted 12 seconds and covered 120 feet — less than the wingspan of a Boeing 747. By the fourth flight that day, Wilbur flew 852 feet in 59 seconds." },
  { mode: "Air", title: "Wright Engine", year: 1903, text: "No engine maker could supply the Wrights with something light enough, so their bicycle-shop mechanic Charlie Taylor built one in about six weeks. It had an aluminium block and made roughly 12 horsepower." },
  { mode: "Air", title: "Flyer on Mars", year: 2021, text: "A scrap of fabric from the 1903 Wright Flyer has been to the Moon with Apollo 11 and to Mars, tucked under the solar panel of NASA's Ingenuity helicopter — whose first flight in 2021 was the first powered flight on another planet." },
  { mode: "Air", title: "Blériot XI", year: 1909, text: "On 25 July 1909, Louis Blériot flew across the English Channel from near Calais to Dover in about 37 minutes, with no compass. He won a £1,000 prize from the Daily Mail." },
  { mode: "Air", title: "Raymonde de Laroche", year: 1910, text: "On 8 March 1910 Raymonde de Laroche of France became the first woman in the world to earn a pilot's licence." },
  { mode: "Air", title: "Harriet Quimby", year: 1912, text: "Harriet Quimby became the first woman to fly across the English Channel on 16 April 1912. Her achievement barely made the papers: the Titanic had sunk the day before." },
  { mode: "Air", title: "Airboat Line", year: 1914, text: "The first scheduled airline flight took off on 1 January 1914: a 23-minute hop across Tampa Bay by the St. Petersburg–Tampa Airboat Line. The first seat was auctioned off, and a former mayor paid $400 for it." },
  { mode: "Air", title: "Bessie Coleman", year: 1921, text: "No American flight school would teach Bessie Coleman, a Black woman, so she learned French and went to France. In 1921 she became the first African American woman, and the first woman of Native American descent, to hold a pilot's licence." },
  { mode: "Air", title: "Mayday", year: 1923, text: "The distress call 'Mayday' was chosen in 1923 by Frederick Mockford, a radio officer at London's Croydon Airport. Much of the traffic was to Paris, so he picked a word that sounded like the French 'm'aider' — help me." },
  { mode: "Air", title: "Autogyro", year: 1923, text: "Spanish engineer Juan de la Cierva flew the first successful autogyro in 1923. Its rotor was unpowered and spun freely in the wind — and his work on rotor hinges helped make the helicopter possible." },
  { mode: "Air", title: "Spirit of St. Louis", year: 1927, text: "Charles Lindbergh flew the Spirit of St. Louis nonstop from New York to Paris in May 1927, in about 33½ hours. A big fuel tank sat in front of the cockpit, so he could not see straight ahead and used a periscope." },
  { mode: "Air", title: "Archie League", year: 1929, text: "The first air traffic controller, Archie League, started work at St. Louis in 1929. He stood at the end of the field with a red flag and a checkered one, and often sat in a wheelbarrow under a beach umbrella." },
  { mode: "Air", title: "First Stewardess", year: 1930, text: "Ellen Church, a registered nurse and a pilot, became the first airline stewardess in 1930, for Boeing Air Transport. For years afterwards, airlines required their stewardesses to be nurses too." },
  { mode: "Air", title: "Earhart Solo", year: 1932, text: "Amelia Earhart flew alone across the Atlantic on 20–21 May 1932, the first woman to do it — five years to the day after Lindbergh. She aimed for Paris but came down in a field in Northern Ireland." },
  { mode: "Air", title: "Hindenburg", year: 1937, text: "The airship Hindenburg was about 245 metres long, more than three times the length of a Boeing 747. When it burned at Lakehurst, New Jersey, in 1937, 62 of the 97 people on board survived." },
  { mode: "Air", title: "Stratoliner", year: 1940, text: "The Boeing 307 Stratoliner, in service from 1940, was the first airliner with a pressurised cabin. It let passengers fly above much of the weather instead of through it." },
  { mode: "Air", title: "Heinkel He 178", year: 1939, text: "Frank Whittle patented a jet engine in Britain in 1930, but Germany flew one first: Hans von Ohain's engine powered the Heinkel He 178 on 27 August 1939. The two men had worked separately and met only after the war." },
  { mode: "Air", title: "Sikorsky VS-300", year: 1939, text: "Igor Sikorsky first flew his VS-300 helicopter in 1939, wearing a hat and business suit. His design — one main rotor plus a small tail rotor — is the layout most helicopters still use." },
  { mode: "Air", title: "Bell X-1", year: 1947, text: "Chuck Yeager broke the sound barrier in the Bell X-1 on 14 October 1947 with two broken ribs from a riding accident. He couldn't close the hatch, so an engineer cut him a length of broom handle to lever it shut." },
  { mode: "Air", title: "Spruce Goose", year: 1947, text: "Howard Hughes's giant flying boat, the H-4 Hercules, flew only once: about a mile, some 70 feet above the water, on 2 November 1947. Nicknamed the Spruce Goose, it was made almost entirely of birch." },
  { mode: "Air", title: "Comet", year: 1952, text: "The de Havilland Comet began the first jet airliner service in 1952. After two crashes in 1954, investigators found metal fatigue cracking from the corners of openings in the fuselage — one reason airliner windows have rounded corners today." },
  { mode: "Air", title: "Black Box", year: 1958, text: "Flight recorders are called black boxes but are painted bright orange so they can be found in wreckage. The idea came from Australian scientist David Warren in the 1950s, after his father died in a plane crash." },
  { mode: "Air", title: "Queen of the Skies", year: 1969, text: "The Boeing 747 first flew on 9 February 1969. Its famous hump exists because Boeing expected it to end up as a freighter: the cockpit was raised so the whole nose could swing open for cargo." },
  { mode: "Air", title: "Concorde", year: 1976, text: "Concorde flew at twice the speed of sound, and air friction heated its skin enough to stretch the airframe by several inches in flight. Its fastest New York to London crossing took 2 hours 52 minutes 59 seconds, in 1996." },
  { mode: "Air", title: "SR-71 Blackbird", year: 1976, text: "The SR-71 Blackbird leaked fuel on the runway, because its panels only sealed once friction heated and expanded them at speed. In 1976 it set the speed record for an air-breathing crewed aircraft — 3,529.6 km/h — which still stands." },
  { mode: "Air", title: "Gimli Glider", year: 1983, text: "In 1983 an Air Canada 767 ran out of fuel at 41,000 feet after a mix-up between pounds and kilograms. The captain, an experienced glider pilot, glided it down to a disused air base at Gimli, Manitoba, and everyone on board survived." },
  { mode: "Air", title: "Voyager", year: 1986, text: "In December 1986, Dick Rutan and Jeana Yeager flew the Voyager around the world without stopping or refuelling — 9 days and 3 minutes in a cockpit about the size of a phone booth." },
  { mode: "Air", title: "An-225 Mriya", year: 1988, text: "The Antonov An-225 Mriya, first flown in 1988, was the heaviest aircraft ever built, with six engines and 32 wheels. Only one was ever finished; it was destroyed at an airfield near Kyiv in 2022." },
  { mode: "Air", title: "Breitling Orbiter 3", year: 1999, text: "In March 1999 Bertrand Piccard and Brian Jones flew the balloon Breitling Orbiter 3 nonstop around the world in under 20 days. In 2016 Piccard went round again — in Solar Impulse 2, a plane powered only by the sun." },
  { mode: "Air", title: "Hudson River", year: 2009, text: "On 15 January 2009, geese knocked out both engines of US Airways Flight 1549 just after takeoff from LaGuardia. Captain Chesley Sullenberger landed the Airbus on the Hudson River, and all 155 people aboard survived." },
  { mode: "Air", title: "Air Force One", year: 1953, text: "Air Force One isn't a plane — it's a call sign, used by any US Air Force aircraft carrying the president. It was adopted in the 1950s after a presidential flight was confused with an airliner using a similar flight number." },
  { mode: "Air", title: "LAX", year: 1947, text: "Airport codes were once two letters. When they went to three, Los Angeles simply added an X — hence LAX. Portland's PDX got its X the same way." },
  { mode: "Air", title: "Y for Canada", year: "1930s", text: "Nearly every major Canadian airport code starts with Y — Toronto is YYZ, Vancouver YVR. The Y is a leftover from old radio station identifiers, where it marked a station with a weather office." },
  { mode: "Air", title: "Lightning Strikes", year: 1963, text: "On average, an airliner is struck by lightning about once a year; the current runs along the skin and out again. The last airliner known to have been brought down by lightning crashed in 1963, and the rules for protecting fuel tanks were tightened after it." },
  { mode: "Air", title: "Airbus A380", year: 2005, text: "The Airbus A380, first flown in 2005, is the largest passenger airliner ever built, certified for up to 853 people. Airlines wanted fewer than expected, and the last one was delivered in 2021." },

  // ---------------- Sea ----------------
  { mode: "Sea", title: "Turtle", year: 1776, text: "The first submarine used in war was the Turtle, a one-man wooden shell hand-cranked by its pilot. In 1776 it tried to fix a bomb to a British warship in New York Harbor but couldn't get through the hull." },
  { mode: "Sea", title: "SS Savannah", year: 1819, text: "The SS Savannah made the first Atlantic crossing by a steam-assisted ship in 1819. It sailed most of the way: its engine ran for only about 80 hours of the 29-day voyage." },
  { mode: "Sea", title: "Great Eastern", year: 1866, text: "Brunel's Great Eastern, launched in 1858, was the largest ship in the world for some 40 years. Too big to make money carrying passengers, it found its calling laying the first lasting transatlantic telegraph cable in 1866." },
  { mode: "Sea", title: "H. L. Hunley", year: 1864, text: "On 17 February 1864 the Confederate submarine H. L. Hunley sank the USS Housatonic, the first submarine ever to sink an enemy warship. It sank too on the way home; it was found in 1995 and raised in 2000." },
  { mode: "Sea", title: "Cutty Sark", year: 1869, text: "The clipper Cutty Sark was launched in 1869 to race tea home from China under sail. That same year the Suez Canal opened, giving steamships a shortcut sailing ships couldn't use, and the tea races were soon over." },
  { mode: "Sea", title: "Mary Celeste", year: 1872, text: "In December 1872 the Mary Celeste was found drifting in the Atlantic, still seaworthy, with six months of food and water aboard — and nobody on her. Her lifeboat was gone, and no trace of the ten people aboard was ever found." },
  { mode: "Sea", title: "Titanic's Lookouts", year: 1912, text: "The Titanic's lookouts had no binoculars. The key to the locker that held them went ashore with officer David Blair, taken off the crew at the last minute; it sold at auction in 2007." },
  { mode: "Sea", title: "Kon-Tiki", year: 1947, text: "In 1947 Thor Heyerdahl and five crewmates sailed a balsa-wood raft, Kon-Tiki, from Peru to Polynesia — about 6,900 km in 101 days — to show that ancient South Americans could have made the trip." },
  { mode: "Sea", title: "Ideal X", year: 1956, text: "The modern shipping container set sail on 26 April 1956, when Malcom McLean's Ideal X carried 58 metal boxes from Newark to Houston. Loading cargo had cost about $5.86 a ton; containers brought it down to about 16 cents." },
  { mode: "Sea", title: "Hovercraft", year: 1959, text: "Christopher Cockerell worked out the hovercraft in the 1950s with a cat-food tin inside a coffee tin and a vacuum cleaner. His SR.N1 crossed the Channel on 25 July 1959 — fifty years to the day after Blériot flew it." },
  { mode: "Sea", title: "Plimsoll Line", year: 1876, text: "Ships carry a painted circle and line, the Plimsoll line, to show how deep they can safely ride. It's named after Samuel Plimsoll, an MP who campaigned against owners sending overloaded 'coffin ships' to sea, and became law in Britain in 1876." },
  { mode: "Sea", title: "Nautilus", year: 1958, text: "In August 1958 the USS Nautilus, the first nuclear-powered submarine, crossed under the ice of the North Pole. The captain's message home was brief: 'Nautilus 90 North.'" },

  // ---------------- Road ----------------
  { mode: "Road", title: "Draisine", year: 1817, text: "The bicycle began without pedals. In 1817 Karl Drais rode his 'running machine' out of Mannheim, pushing along with his feet, and covered about 14 km in roughly an hour." },
  { mode: "Road", title: "Bertha Benz", year: 1888, text: "In August 1888 Bertha Benz drove her husband's Patent-Motorwagen about 106 km to her mother's house, without telling him. She cleaned a fuel line with a hatpin and bought fuel at a pharmacy in Wiesloch, now called the world's first filling station." },
  { mode: "Road", title: "Speeding Ticket", year: 1896, text: "The first person convicted of speeding was Walter Arnold of Kent, caught in January 1896 doing about 8 mph in a 2 mph zone. A policeman chased him down on a bicycle, and he was fined one shilling." },
  { mode: "Road", title: "Windshield Wiper", year: 1903, text: "Mary Anderson patented a windshield wiper in 1903, after a winter streetcar ride in New York where the driver kept leaning out to clear the glass. Hers was worked by a lever from inside the vehicle." },
  { mode: "Road", title: "Model T Line", year: 1913, text: "When Ford put the Model T on a moving assembly line in 1913, the time to build a chassis fell from about 12½ hours to about 1½. From 1914 the car came in black only, because black paint dried fastest." },
  { mode: "Road", title: "Three-Point Belt", year: 1959, text: "Volvo engineer Nils Bohlin designed the three-point seat belt in 1959. Volvo left the design open for every carmaker to use without paying, and it is credited with saving more than a million lives." },
  { mode: "Road", title: "ThrustSSC", year: 1997, text: "On 15 October 1997 ThrustSSC, driven by RAF pilot Andy Green, became the first car to break the sound barrier, setting a land-speed record of 763 mph in Nevada's Black Rock Desert. It still stands." },
  { mode: "Road", title: "Omnibus", year: 1829, text: "George Shillibeer started London's first omnibus service in 1829: a horse-drawn coach running between Paddington and the Bank. The name came from Latin — 'for everyone' — and was later shortened to bus." }
];

// Today's board, for anyone who asks: departures.html, and the ticker on the
// home page. `dayNumber` counts local days, as app.js does.
window.Transit = (function () {
  "use strict";

  const pool = (...modes) => VEHICLE_FACTS.filter((f) => modes.includes(f.mode));
  const AIR = pool("Air"), RAIL = pool("Rail"), REST = pool("Sea", "Road");
  const WHERE = { Air: "Gate", Rail: "Plat", Sea: "Pier", Road: "Bay" };

  function board(dayNumber) {
    // Two a day off the air and rail decks — consecutive cards, which can
    // never be the same one (deck.js deals each half of a pool separately)
    const picks = [
      Deck.deal(AIR, 51, dayNumber * 2), Deck.deal(RAIL, 52, dayNumber * 2),
      Deck.deal(AIR, 51, dayNumber * 2 + 1), Deck.deal(RAIL, 52, dayNumber * 2 + 1),
      Deck.deal(REST, 53, dayNumber)
    ];
    const r = Deck.rng(dayNumber * 977 + 31);
    const order = Deck.permute(picks.length, dayNumber * 59 + 3);
    let mins = 6 * 60 + 5 * Math.floor(r() * 10);              // the first one goes between 06:00 and 06:45
    return order.map((i) => {
      const f = picks[i];
      const at = mins;
      mins += 5 * (8 + Math.floor(r() * 24));                    // 40 minutes to 2¼ hours to the next
      const n = 1 + Math.floor(r() * (f.mode === "Air" ? 38 : f.mode === "Rail" ? 14 : 9));
      const gate = f.mode === "Air" ? "ABCD"[Math.floor(r() * 4)] + n : String(n);
      return {
        id: VEHICLE_FACTS.indexOf(f),
        mode: f.mode, title: f.title, year: f.year, text: f.text,
        time: `${String(Math.floor(at / 60) % 24).padStart(2, "0")}:${String(at % 60).padStart(2, "0")}`,
        where: WHERE[f.mode], gate
      };
    });
  }

  return Object.freeze({ facts: VEHICLE_FACTS, board });
})();
