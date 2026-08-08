// Local fixture catalog for tests. Poster artwork and synopses sourced from
// Wikipedia; preview clips are public H.264 sample videos standing in for
// trailers. Generated once at project setup; treated as the remote catalog
// by the simulated API in ./catalog.ts.

import type { Rail } from '../src/api/types';

export const RAILS: Rail[] = [
  {
    "id": "marvel",
    "title": "Marvel Movies",
    "movies": [
      {
        "id": "iron-man",
        "imdbId": "tt0371746",
        "railId": "marvel",
        "title": "Iron Man",
        "year": 2008,
        "runtimeMinutes": 126,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/02/Iron_Man_%282008_film%29_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "Iron Man is a 2008 American superhero film based on the Marvel Comics character Iron Man. Produced by Marvel Studios and distributed by Paramount Pictures, it is the first film in the Marvel Cinematic Universe (MCU). Directed by Jon Favreau and written by the teams of Mark Fergus & Hawk Ostby and Art Marcum & Matt Holloway, the film stars Robert Downey Jr. as Tony Stark / Iron Man alongside Terrence Howard, Jeff Bridges, Gwyneth Paltrow, Leslie Bibb, and Shaun Toub."
      },
      {
        "id": "the-avengers",
        "imdbId": "tt0848228",
        "railId": "marvel",
        "title": "The Avengers",
        "year": 2012,
        "runtimeMinutes": 143,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Marvel's The Avengers (titled Marvel Avengers Assemble in the United Kingdom and Ireland and commonly referred to as simply The Avengers) is a 2012 American superhero film based on the Marvel Comics superhero team the Avengers. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the sixth film in the Marvel Cinematic Universe (MCU). Written and directed by Joss Whedon, the film features an ensemble cast including Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson, and Jeremy Renner as the Avengers, alongside Tom Hiddleston, Stellan Skarsgård, and Samuel L. Jackson. In the film, Nick Fury and the spy agency S.H.I.E.L.D. recruit Tony Stark, Steve Rogers, Bruce Banner, Thor, Natasha Romanoff, and Clint Barton to form a team capable of stopping Thor's brother Loki from subjugating Earth."
      },
      {
        "id": "guardians-of-the-galaxy",
        "imdbId": "tt2015381",
        "railId": "marvel",
        "title": "Guardians of the Galaxy",
        "year": 2014,
        "runtimeMinutes": 121,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/33/Guardians_of_the_Galaxy_%28film%29_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "Guardians of the Galaxy (retroactively referred to as Guardians of the Galaxy Vol. 1) is a 2014 American superhero film based on the Marvel Comics superhero team the Guardians of the Galaxy. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 10th film in the Marvel Cinematic Universe (MCU). Directed by James Gunn, who wrote the screenplay with Nicole Perlman, it features an ensemble cast including Chris Pratt, Zoe Saldaña, Dave Bautista, Vin Diesel, and Bradley Cooper as the titular Guardians, along with Lee Pace, Michael Rooker, Karen Gillan, Djimon Hounsou, John C. Reilly, Glenn Close, and Benicio del Toro."
      },
      {
        "id": "captain-america-the-winter-soldier",
        "imdbId": "tt1843866",
        "railId": "marvel",
        "title": "Captain America: The Winter Soldier",
        "year": 2014,
        "runtimeMinutes": 136,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9e/Captain_America_The_Winter_Soldier_poster.jpg",
        "previewUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "description": "Captain America: The Winter Soldier is a 2014 American superhero film based on the Marvel Comics character Captain America, produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures. It is the sequel to Captain America: The First Avenger (2011) and the ninth film in the Marvel Cinematic Universe (MCU). The film was directed by Anthony and Joe Russo from a screenplay by Christopher Markus and Stephen McFeely. It stars Chris Evans as Steve Rogers / Captain America alongside Scarlett Johansson, Sebastian Stan, Anthony Mackie, Cobie Smulders, Frank Grillo, Emily VanCamp, Hayley Atwell, Toby Jones, Jenny Agutter, Robert Redford, and Samuel L. Jackson."
      },
      {
        "id": "doctor-strange",
        "imdbId": "tt1211837",
        "railId": "marvel",
        "title": "Doctor Strange",
        "year": 2016,
        "runtimeMinutes": 115,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a1/Doctor_Strange_%282016_film%29_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "Doctor Strange is a 2016 American superhero film based on the Marvel Comics character of the same name. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 14th film in the Marvel Cinematic Universe (MCU). The film was directed by Scott Derrickson from a screenplay he wrote with Jon Spaihts and C. Robert Cargill, and stars Benedict Cumberbatch as neurosurgeon Stephen Strange along with Chiwetel Ejiofor, Rachel McAdams, Benedict Wong, Michael Stuhlbarg, Benjamin Bratt, Scott Adkins, Mads Mikkelsen, and Tilda Swinton. In the film, Strange learns the mystic arts after a career-ending car crash."
      },
      {
        "id": "thor-ragnarok",
        "imdbId": "tt3501632",
        "railId": "marvel",
        "title": "Thor: Ragnarok",
        "year": 2017,
        "runtimeMinutes": 130,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7d/Thor_Ragnarok_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Thor: Ragnarok is a 2017 American superhero film based on the Marvel Comics character Thor, produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures. It is the sequel to Thor (2011) and Thor: The Dark World (2013), and is the 17th film in the Marvel Cinematic Universe (MCU). The film was directed by Taika Waititi from a screenplay by Eric Pearson and the writing team of Craig Kyle and Christopher Yost, and stars Chris Hemsworth as Thor alongside Tom Hiddleston, Cate Blanchett, Idris Elba, Jeff Goldblum, Tessa Thompson, Karl Urban, Mark Ruffalo, and Anthony Hopkins. In the film, Thor must escape the alien planet Sakaar in time to save Asgard from Hela (Blanchett) and the impending Ragnarök."
      },
      {
        "id": "black-panther",
        "imdbId": "tt1825683",
        "railId": "marvel",
        "title": "Black Panther",
        "year": 2018,
        "runtimeMinutes": 134,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d6/Black_Panther_%28film%29_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "Black Panther is a 2018 American superhero film based on the Marvel Comics character of the same name. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the 18th film in the Marvel Cinematic Universe (MCU). The film was directed by Ryan Coogler, who co-wrote the screenplay with Joe Robert Cole, and it stars Chadwick Boseman as T'Challa / Black Panther alongside Michael B. Jordan, Lupita Nyong'o, Danai Gurira, Martin Freeman, Daniel Kaluuya, Letitia Wright, Winston Duke, Sterling K. Brown, Angela Bassett, Forest Whitaker, and Andy Serkis. In Black Panther, T'Challa is crowned king of Wakanda following his father's death, but he is challenged by Killmonger (Jordan), who plans to abandon the country's isolationist policies and begin a global revolution."
      },
      {
        "id": "avengers-infinity-war",
        "imdbId": "tt4154756",
        "railId": "marvel",
        "title": "Avengers: Infinity War",
        "year": 2018,
        "runtimeMinutes": 149,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/4d/Avengers_Infinity_War_poster.jpg",
        "previewUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "description": "Avengers: Infinity War is a 2018 American superhero film based on the Marvel Comics superhero team the Avengers. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the sequel to The Avengers (2012) and Avengers: Age of Ultron (2015), and the 19th film in the Marvel Cinematic Universe (MCU). Directed by Anthony and Joe Russo and written by Christopher Markus and Stephen McFeely, the film features an ensemble cast including Robert Downey Jr., Chris Hemsworth, Mark Ruffalo, Chris Evans, Scarlett Johansson, Benedict Cumberbatch, Don Cheadle, Tom Holland, Chadwick Boseman, Paul Bettany, Elizabeth Olsen, Anthony Mackie, Sebastian Stan, Danai Gurira, Letitia Wright, Dave Bautista, Zoe Saldaña, Josh Brolin, and Chris Pratt. In the film, the Avengers and the Guardians of the Galaxy attempt to stop Thanos from collecting the six powerful Infinity Stones as part of his quest to kill half of all life in the universe."
      },
      {
        "id": "avengers-endgame",
        "imdbId": "tt4154796",
        "railId": "marvel",
        "title": "Avengers: Endgame",
        "year": 2019,
        "runtimeMinutes": 181,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/0d/Avengers_Endgame_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "Avengers: Endgame is a 2019 American superhero film based on the Marvel Comics superhero team the Avengers. Produced by Marvel Studios and distributed by Walt Disney Studios Motion Pictures, it is the direct sequel to Avengers: Infinity War (2018) and the 22nd film in the Marvel Cinematic Universe (MCU). Directed by Anthony and Joe Russo and written by Christopher Markus and Stephen McFeely, the film features an ensemble cast that includes Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson, Jeremy Renner, Don Cheadle, Paul Rudd, Brie Larson, Karen Gillan, Danai Gurira, Benedict Wong, Jon Favreau, Bradley Cooper, Gwyneth Paltrow, and Josh Brolin. In the film, the surviving members of the Avengers and their allies attempt to reverse Thanos's actions in Infinity War, which erased half of all life in the universe."
      },
      {
        "id": "spider-man-no-way-home",
        "imdbId": "tt10872600",
        "railId": "marvel",
        "title": "Spider-Man: No Way Home",
        "year": 2021,
        "runtimeMinutes": 148,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Spider-Man: No Way Home is a 2021 American superhero film based on the Marvel Comics character Spider-Man. Produced by Columbia Pictures, Marvel Studios, and Pascal Pictures, and distributed by Sony Pictures Releasing, it is the sequel to Spider-Man: Homecoming (2017) and Spider-Man: Far From Home (2019), and the 27th film in the Marvel Cinematic Universe (MCU). The film was directed by Jon Watts, written by Chris McKenna and Erik Sommers, and stars Tom Holland as Peter Parker / Spider-Man alongside Zendaya, Benedict Cumberbatch, Jacob Batalon, Jon Favreau, Jamie Foxx, Willem Dafoe, Alfred Molina, Benedict Wong, Tony Revolori, Marisa Tomei, Andrew Garfield, and Tobey Maguire. In the film, Peter asks Dr."
      }
    ]
  },
  {
    "id": "bond",
    "title": "James Bond Movies",
    "movies": [
      {
        "id": "dr-no",
        "imdbId": "tt0055928",
        "railId": "bond",
        "title": "Dr. No",
        "year": 1962,
        "runtimeMinutes": 110,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/4/43/Dr._No_-_UK_cinema_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "Dr. No is a 1962 spy film and the first film in the James Bond series, starring Sean Connery as the fictional MI6 agent James Bond. Co-starring Ursula Andress, Joseph Wiseman and Jack Lord, it was directed by Terence Young and adapted by Richard Maibaum, Johanna Harwood, and Berkely Mather from the 1958 novel by Ian Fleming. The film was produced by Harry Saltzman and Albert R. Broccoli of Eon Productions, a partnership that continued until 1975."
      },
      {
        "id": "goldfinger",
        "imdbId": "tt0058150",
        "railId": "bond",
        "title": "Goldfinger",
        "year": 1964,
        "runtimeMinutes": 110,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/9/9a/Goldfinger_-_UK_cinema_poster.jpg",
        "previewUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "description": "Goldfinger is a 1964 spy film and the third instalment in the James Bond series produced by Eon Productions, starring Sean Connery as the fictional MI6 agent James Bond. It is based on the 1959 novel by Ian Fleming. The film also stars Honor Blackman, Gert Fröbe and Shirley Eaton. Goldfinger was produced by Albert R. Broccoli and Harry Saltzman."
      },
      {
        "id": "the-spy-who-loved-me",
        "imdbId": "tt0076752",
        "railId": "bond",
        "title": "The Spy Who Loved Me",
        "year": 1977,
        "runtimeMinutes": 125,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/d7/The_Spy_Who_Loved_Me_%28UK_cinema_poster%29.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "The Spy Who Loved Me is a 1977 spy film, the tenth in the James Bond series produced by Eon Productions. It is the third to star Roger Moore as the fictional secret agent James Bond and the second to be directed by Lewis Gilbert. The film co-stars Barbara Bach and Curt Jurgens. The screenplay was by Christopher Wood and Richard Maibaum, with an uncredited rewrite by Tom Mankiewicz."
      },
      {
        "id": "licence-to-kill",
        "imdbId": "tt0097742",
        "railId": "bond",
        "title": "Licence to Kill",
        "year": 1989,
        "runtimeMinutes": 133,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/c2/Licence_to_Kill_-_UK_cinema_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Licence to Kill is a 1989 spy film, the sixteenth in the James Bond series produced by Eon Productions, and the second and final film to star Timothy Dalton as the MI6 agent James Bond. In the film, Bond resigns from MI6 in order to take revenge against the drug lord Franz Sanchez who ordered an attack against Bond's friend and CIA agent Felix Leiter and the murder of Felix's wife after their wedding. Licence to Kill was the fifth and final Bond film directed by John Glen and the last to feature Robert Brown as M and Caroline Bliss as Miss Moneypenny. It was also the last to feature the work of screenwriter Richard Maibaum, title designer Maurice Binder and producer Albert R. Broccoli, who all died in the following years."
      },
      {
        "id": "goldeneye",
        "imdbId": "tt0113189",
        "railId": "bond",
        "title": "GoldenEye",
        "year": 1995,
        "runtimeMinutes": 130,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/24/GoldenEye_-_UK_cinema_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "GoldenEye is a 1995 spy film, the seventeenth in the James Bond series produced by Eon Productions, and the first to star Pierce Brosnan as the fictional MI6 agent James Bond. Directed by Martin Campbell, it was the first in the series not to use any story elements from the works of novelist Ian Fleming. GoldenEye was also the first James Bond film not produced by Albert R. Broccoli, following his stepping down from Eon Productions and replacement by his daughter, Barbara Broccoli (along with Michael G. Wilson, although Broccoli was still involved as a consultant producer; it was his final film project before his death in 1996). The story was conceived and written by Michael France, with later collaboration by other writers."
      },
      {
        "id": "casino-royale",
        "imdbId": "tt0381061",
        "railId": "bond",
        "title": "Casino Royale",
        "year": 2006,
        "runtimeMinutes": 144,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/8/82/Casino_Royale_%282006_film_poster%29.jpg",
        "previewUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "description": "Casino Royale is a 2006 spy thriller film, the twenty-first in the James Bond series by Eon Productions, the third screen adaptation of Ian Fleming's 1953 novel of the same name, and the first to star Daniel Craig as the fictional MI6 agent James Bond. The second entry in the film series to be directed by Martin Campbell, Casino Royale's screenplay was written by Neal Purvis, Robert Wade and Paul Haggis; the film co-stars Eva Green, Mads Mikkelsen, Judi Dench and Jeffrey Wright. In the film, Bond is on a mission to bankrupt the terrorism financier Le Chiffre (Mikkelsen) in a high-stakes poker game at the Casino Royale in Montenegro. Following Die Another Day (2002), Eon decided to reboot the franchise, attempting to provide a realistic and darker exploration of a less experienced and more vulnerable Bond."
      },
      {
        "id": "skyfall",
        "imdbId": "tt1074638",
        "railId": "bond",
        "title": "Skyfall",
        "year": 2012,
        "runtimeMinutes": 143,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/a/a7/Skyfall_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "Skyfall is a 2012 spy film and the twenty-third in the James Bond series produced by Eon Productions. The film is the third to star Daniel Craig as fictional MI6 agent James Bond and features Javier Bardem as Raoul Silva, the villain, with Judi Dench returning as M. The film was directed by Sam Mendes and written by Neal Purvis, Robert Wade, and John Logan. In the film, Bond investigates a series of targeted data leaks and co-ordinated attacks on MI6 led by Silva. It sees the return of two recurring characters, Miss Moneypenny (played by Naomie Harris) and Q (played by Ben Whishaw), after an absence of two films."
      },
      {
        "id": "spectre",
        "imdbId": "tt2379713",
        "railId": "bond",
        "title": "Spectre",
        "year": 2015,
        "runtimeMinutes": 148,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/b/b9/Spectre_2015_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Spectre is a 2015 spy thriller film and the twenty-fourth instalment in the James Bond film series produced by Eon Productions. The sequel to Skyfall (2012), it is the fourth film to star Daniel Craig as the fictional MI6 agent James Bond. The film was directed by Sam Mendes and written by John Logan, Neal Purvis, Robert Wade, and Jez Butterworth from a story conceived by Logan, Purvis, and Wade. The film co-stars Christoph Waltz, Léa Seydoux, Ben Whishaw, Naomie Harris, Dave Bautista, Monica Bellucci, and Ralph Fiennes."
      },
      {
        "id": "no-time-to-die",
        "imdbId": "tt2382320",
        "railId": "bond",
        "title": "No Time to Die",
        "year": 2021,
        "runtimeMinutes": 163,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/f/fe/No_Time_to_Die_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "No Time to Die is a 2021 spy thriller film and the twenty-fifth film in the James Bond series. The sequel to Spectre (2015), it is the fifth and final film to star Daniel Craig as the fictional British MI6 agent James Bond. In the film, Bond has retired from active service in MI6 and is recruited by the CIA to extract a kidnapped scientist carrying deadly DNA-targeting nanobots, leading him to uncover a plot by the bioterrorist Lyutsifer Safin to kill millions of people. The film was directed by Cary Joji Fukunaga from a screenplay he co-wrote with Neal Purvis and Robert Wade and Phoebe Waller-Bridge, based on a story conceived by Purvis, Wade, and Fukunaga."
      }
    ]
  },
  {
    "id": "potter",
    "title": "Harry Potter Movies",
    "movies": [
      {
        "id": "harry-potter-and-the-philosophers-stone",
        "imdbId": "tt0241527",
        "railId": "potter",
        "title": "Harry Potter and the Philosopher's Stone",
        "year": 2001,
        "runtimeMinutes": 152,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/7/7a/Harry_Potter_and_the_Philosopher%27s_Stone_banner.jpg",
        "previewUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "description": "Harry Potter and the Philosopher's Stone (also known as Harry Potter and the Sorcerer's Stone in the United States, India and the Philippines) is a 2001 fantasy film directed by Chris Columbus and written by Steve Kloves, based on the 1997 novel by J. K. Rowling. It is the first instalment in the Harry Potter film series, and stars Daniel Radcliffe as Harry Potter, with Rupert Grint as Ron Weasley, and Emma Watson as Hermione Granger. The film follows Harry's first year at Hogwarts as he discovers that he is a famous wizard and begins his formal wizarding education. Warner Bros."
      },
      {
        "id": "harry-potter-and-the-chamber-of-secrets",
        "imdbId": "tt0295297",
        "railId": "potter",
        "title": "Harry Potter and the Chamber of Secrets",
        "year": 2002,
        "runtimeMinutes": 161,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/c0/Harry_Potter_and_the_Chamber_of_Secrets_movie.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "Harry Potter and the Chamber of Secrets is a 2002 fantasy film directed by Chris Columbus from a screenplay by Steve Kloves. It is based on the 1998 novel Harry Potter and the Chamber of Secrets by J. K. Rowling. Produced by David Heyman, it is the sequel to Harry Potter and the Philosopher's Stone (2001) and the second instalment in the Harry Potter film series. The film stars Daniel Radcliffe as Harry Potter, with Rupert Grint and Emma Watson as his best friends Ron Weasley and Hermione Granger respectively."
      },
      {
        "id": "harry-potter-and-the-prisoner-of-azkaban",
        "imdbId": "tt0304141",
        "railId": "potter",
        "title": "Harry Potter and the Prisoner of Azkaban",
        "year": 2004,
        "runtimeMinutes": 142,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/1/18/Harry_Potter_and_the_Prisoner_of_Azkaban_film_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Harry Potter and the Prisoner of Azkaban is a 2004 fantasy film directed by Alfonso Cuarón from a screenplay by Steve Kloves. It is based on the 1999 novel Harry Potter and the Prisoner of Azkaban by J. K. Rowling. It is the sequel to Harry Potter and the Chamber of Secrets (2002) and the third instalment in the Harry Potter film series. The film stars Daniel Radcliffe as Harry Potter, alongside Rupert Grint and Emma Watson as Harry's best friends Ron Weasley and Hermione Granger, respectively."
      },
      {
        "id": "harry-potter-and-the-goblet-of-fire",
        "imdbId": "tt0330373",
        "railId": "potter",
        "title": "Harry Potter and the Goblet of Fire",
        "year": 2005,
        "runtimeMinutes": 157,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/c/c9/Harry_Potter_and_the_Goblet_of_Fire_Poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "Harry Potter and the Goblet of Fire is a 2005 fantasy film directed by Mike Newell from a screenplay by Steve Kloves. It is based on the 2000 novel Harry Potter and the Goblet of Fire by J. K. Rowling. It is the sequel to Harry Potter and the Prisoner of Azkaban (2004) and the fourth instalment in the Harry Potter film series. The film stars Daniel Radcliffe as Harry Potter, alongside Rupert Grint and Emma Watson as Harry's best friends Ron Weasley and Hermione Granger, respectively."
      },
      {
        "id": "harry-potter-and-the-order-of-the-phoenix",
        "imdbId": "tt0373889",
        "railId": "potter",
        "title": "Harry Potter and the Order of the Phoenix",
        "year": 2007,
        "runtimeMinutes": 138,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/e/e7/Harry_Potter_and_the_Order_of_the_Phoenix_poster.jpg",
        "previewUrl": "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
        "description": "Harry Potter and the Order of the Phoenix is a 2007 fantasy film directed by David Yates from a screenplay by Michael Goldenberg. It is based on the 2003 novel Harry Potter and the Order of the Phoenix by J. K. Rowling. It is the sequel to Harry Potter and the Goblet of Fire (2005) and the fifth instalment in the Harry Potter film series. The film stars Daniel Radcliffe as Harry Potter, alongside Rupert Grint and Emma Watson as Harry's best friends Ron Weasley and Hermione Granger respectively."
      },
      {
        "id": "harry-potter-and-the-half-blood-prince",
        "imdbId": "tt0417741",
        "railId": "potter",
        "title": "Harry Potter and the Half-Blood Prince",
        "year": 2009,
        "runtimeMinutes": 153,
        "certificate": "PG",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/3/3f/Harry_Potter_and_the_Half-Blood_Prince_poster.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/1080/Big_Buck_Bunny_1080_10s_5MB.mp4",
        "description": "Harry Potter and the Half-Blood Prince is a 2009 fantasy film directed by David Yates from a screenplay by Steve Kloves. It is based on the 2005 novel Harry Potter and the Half-Blood Prince by J. K. Rowling. It is the sequel to Harry Potter and the Order of the Phoenix (2007) and the sixth instalment in the Harry Potter film series. It stars Daniel Radcliffe as Harry Potter, alongside Rupert Grint and Emma Watson as Harry's best friends Ron Weasley and Hermione Granger respectively."
      },
      {
        "id": "harry-potter-and-the-deathly-hallows-part-1",
        "imdbId": "tt0926084",
        "railId": "potter",
        "title": "Harry Potter and the Deathly Hallows – Part 1",
        "year": 2010,
        "runtimeMinutes": 146,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/2/2d/Harry_Potter_and_the_Deathly_Hallows_%E2%80%93_Part_1.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/jellyfish/mp4/h264/1080/Jellyfish_1080_10s_5MB.mp4",
        "description": "Harry Potter and the Deathly Hallows – Part 1 is a 2010 fantasy film directed by David Yates from a screenplay by Steve Kloves. The first of two cinematic parts based on the 2007 novel Harry Potter and the Deathly Hallows by J. K. Rowling, it is the sequel to Harry Potter and the Half-Blood Prince (2009) and the seventh instalment in the Harry Potter film series. The film stars Daniel Radcliffe as Harry Potter, with Rupert Grint and Emma Watson reprising roles as Harry's best friends Ron Weasley and Hermione Granger, respectively. The film follows Harry as he has been asked by Dumbledore to find and destroy Lord Voldemort's secret to immortality – the Horcruxes."
      },
      {
        "id": "harry-potter-and-the-deathly-hallows-part-2",
        "imdbId": "tt1201607",
        "railId": "potter",
        "title": "Harry Potter and the Deathly Hallows – Part 2",
        "year": 2011,
        "runtimeMinutes": 130,
        "certificate": "PG-13",
        "posterUrl": "https://upload.wikimedia.org/wikipedia/en/d/df/Harry_Potter_and_the_Deathly_Hallows_%E2%80%93_Part_2.jpg",
        "previewUrl": "https://test-videos.co.uk/vids/sintel/mp4/h264/1080/Sintel_1080_10s_5MB.mp4",
        "description": "Harry Potter and the Deathly Hallows – Part 2 is a 2011 fantasy film directed by David Yates from a screenplay by Steve Kloves. It is the second of two cinematic parts based on the 2007 novel by J. K. Rowling, and the eighth and final instalment of the Harry Potter film series. The film follows Harry as he continues his quest to find and destroy Lord Voldemort's Horcruxes in order to destroy him once and for all. The film stars an ensemble cast comprising Daniel Radcliffe as Harry Potter, and Rupert Grint and Emma Watson as Harry's best friends, Ron Weasley and Hermione Granger, alongside Helena Bonham Carter, Robbie Coltrane, Warwick Davis, Ralph Fiennes, Michael Gambon, John Hurt, Jason Isaacs, Gary Oldman, Alan Rickman, Maggie Smith, David Thewlis, and Julie Walters."
      }
    ]
  }
];
