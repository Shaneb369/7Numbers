function CreateQuestions (quizDay)

{


    const quizzes = [
    // --- Theme 0: Space & Astronomy ---
    {
      id: 0,
      theme: "Space & Astronomy",
      questions: [
        { question: "Roughly how many thousands of kilometers separate Earth and its Moon?", correctAnswer: 384, missingNumPlace: 0 },
        { question: "Only a handful of humans have set foot on the Moon. How many in total?", correctAnswer: 12, missingNumPlace: 1 },
        { question: "Saturn leads the solar system in moons. How many are currently confirmed?", correctAnswer: 146, missingNumPlace: 0 },
        { question: "The Space Age began with Sputnik. In what year was it launched?", correctAnswer: 1957, missingNumPlace: 2 },
        { question: "Galileo turned his telescope skyward in the early 1600s. In what year did he first observe Jupiter’s moons?", correctAnswer: 1610, missingNumPlace: 1 },
        { question: "Almost all the mass of our solar system resides in the Sun. What percentage is it?", correctAnswer: 99.8, missingNumPlace: 1 },
        { question: "Proxima Centauri is the nearest star after the Sun. How many light years away is it?", correctAnswer: 4.2, missingNumPlace: 0 }
      ],
      sources: [
        "https://solarsystem.nasa.gov/moons/earths-moon/overview/",
        "https://www.nasa.gov/mission_pages/apollo/missions/apollo11.html",
        "https://solarsystem.nasa.gov/moons/saturn-moons/overview/",
        "https://history.nasa.gov/sputnik/",
        "https://www.esa.int/Science_Exploration/Space_Science/Galileo_s_observations_of_Jupiter",
        "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html",
        "https://www.esa.int/Science_Exploration/Space_Science/Proxima_Centauri"
      ]
    },

    // --- Theme 1: Olympic Records ---
    {
      id: 1,
      theme: "Olympic Records",
      questions: [
        { question: "The fastest man alive: What is Usain Bolt’s 100m world record time in seconds?", correctAnswer: 9.58, missingNumPlace: 2 },
        { question: "Michael Phelps is the most decorated Olympian. How many gold medals did he win?", correctAnswer: 23, missingNumPlace: 0 },
        { question: "Modern Olympic Games began in Athens. In what year?", correctAnswer: 1896, missingNumPlace: 3 },
        { question: "The Olympic rings are iconic. How many are there?", correctAnswer: 5, missingNumPlace: 0 },
        { question: "The men’s marathon world record is just over 2 hours. What is it in minutes? (format: 121 for 2:01)", correctAnswer: 121, missingNumPlace: 1 },
        { question: "How many sports featured in the Tokyo 2020 Olympics?", correctAnswer: 33, missingNumPlace: 0 },
        { question: "Summer Olympics are held at what interval, in years?", correctAnswer: 4, missingNumPlace: 0 }
      ],
      sources: [
        "https://www.worldathletics.org/records/by-category/world-records",
        "https://olympics.com/en/athletes/michael-phelps",
        "https://olympics.com/en/olympic-games/athens-1896",
        "https://olympics.com/ioc/olympic-rings",
        "https://www.worldathletics.org/records/by-category/world-records",
        "https://olympics.com/en/olympic-games/tokyo-2020",
        "https://olympics.com/en/olympic-games"
      ]
    },

    // --- Theme 2: Human Body ---
    {
      id: 2,
      theme: "Human Body",
      questions: [
        { question: "An adult human skeleton contains how many bones?", correctAnswer: 206, missingNumPlace: 0 },
        { question: "Normal body temperature is about what, in Celsius?", correctAnswer: 37, missingNumPlace: 1 },
        { question: "How many chambers does a human heart have?", correctAnswer: 4, missingNumPlace: 0 },
        { question: "How many teeth does a typical adult human have?", correctAnswer: 32, missingNumPlace: 0 },
        { question: "On average, what percentage of the human body is water?", correctAnswer: 60, missingNumPlace: 1 },
        { question: "Humans have how many pairs of ribs?", correctAnswer: 12, missingNumPlace: 0 },
        { question: "An average adult carries how many liters of blood?", correctAnswer: 5, missingNumPlace: 0 }
      ],
      sources: [
        "https://www.ncbi.nlm.nih.gov/books/NBK537199/",
        "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/water/art-20044256",
        "https://www.heart.org/en/health-topics/consumer-healthcare/what-is-cardiovascular-disease/how-the-heart-works",
        "https://www.ada.org/resources/research/science-and-research-institute/oral-health-topics/adult-oral-health",
        "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/water/art-20044256",
        "https://www.ncbi.nlm.nih.gov/books/NBK537199/",
        "https://www.nhlbi.nih.gov/health/heart/anatomy"
      ]
    },

    // --- Theme 3: Movie Blockbusters ---
    {
      id: 3,
      theme: "Movie Blockbusters",
      questions: [
        { question: "James Cameron’s Titanic premiered in what year?", correctAnswer: 1997, missingNumPlace: 2 },
        { question: "Avatar became the top-grossing film worldwide. How many billions did it earn (approx.)?", correctAnswer: 2.9, missingNumPlace: 0 },
        { question: "The Lord of the Rings: Return of the King won a record number of Oscars. How many?", correctAnswer: 11, missingNumPlace: 0 },
        { question: "The first Star Wars film hit theaters in what year?", correctAnswer: 1977, missingNumPlace: 3 },
        { question: "Gone with the Wind is epic in length. How many minutes long is it?", correctAnswer: 238, missingNumPlace: 1 },
        { question: "How many Shrek films are there in the main series?", correctAnswer: 4, missingNumPlace: 0 },
        { question: "As of 2023, how many Fast & Furious films have been released?", correctAnswer: 10, missingNumPlace: 1 }
      ],
      sources: [
        "https://www.boxofficemojo.com/title/tt0120338/",
        "https://www.boxofficemojo.com/title/tt0499549/",
        "https://www.oscars.org/oscars/ceremonies/2004",
        "https://www.imdb.com/title/tt0076759/",
        "https://www.imdb.com/title/tt0031381/",
        "https://www.imdb.com/title/tt0126029/",
        "https://www.boxofficemojo.com/franchise/fr2388913797/"
      ]
    },

    // --- Theme 4: Animal Kingdom ---
    {
      id: 4,
      theme: "Animal Kingdom",
      questions: [
        { question: "An octopus has multiple hearts. How many?", correctAnswer: 3, missingNumPlace: 0 },
        { question: "The cheetah is the fastest land mammal. What is its top speed in km/h?", correctAnswer: 120, missingNumPlace: 0 },
        { question: "Giant tortoises are champions of longevity. How many years can they live?", correctAnswer: 150, missingNumPlace: 2 },
        { question: "How many chambers are in a cow’s stomach?", correctAnswer: 4, missingNumPlace: 0 },
        { question: "The wandering albatross has the largest wingspan of any bird. How many meters across?", correctAnswer: 3.5, missingNumPlace: 1 },
        { question: "How many species of penguins exist worldwide?", correctAnswer: 18, missingNumPlace: 1 },
        { question: "A queen bee can lay thousands of eggs in a single day. About how many?", correctAnswer: 2000, missingNumPlace: 0 }
      ],
      sources: [
        "https://www.nationalgeographic.com/animals/invertebrates/facts/octopus",
        "https://www.nationalgeographic.com/animals/mammals/facts/cheetah",
        "https://www.nationalgeographic.com/animals/reptiles/facts/galapagos-tortoise",
        "https://www.nationalgeographic.com/animals/birds/facts/wandering-albatross",
        "https://www.worldwildlife.org/species/penguin",
        "https://www.worldwildlife.org/species/african-penguin",
        "https://www.smithsonianmag.com/science-nature/the-busy-life-of-queen-bee-180977328/"
      ]
    },

    // --- Theme 5: World History ---
    {
      id: 5,
      theme: "World History",
      questions: [
        { question: "The Great Fire of London occurred in what year?", correctAnswer: 1666, missingNumPlace: 3 },
        { question: "The Berlin Wall fell in what year?", correctAnswer: 1989, missingNumPlace: 2 },
        { question: "Julius Caesar was assassinated in which year BC?", correctAnswer: 44, missingNumPlace: 1 },
        { question: "World War I began in what year?", correctAnswer: 1914, missingNumPlace: 2 },
        { question: "The French Revolution began in what year?", correctAnswer: 1789, missingNumPlace: 2 },
        { question: "Christopher Columbus sailed west across the Atlantic in what year?", correctAnswer: 1492, missingNumPlace: 1 },
        { question: "The Roman Empire officially fell in what year AD?", correctAnswer: 476, missingNumPlace: 2 }
      ],
      sources: [
        "https://www.britannica.com/event/Great-Fire-of-London",
        "https://www.britannica.com/event/Berlin-Wall",
        "https://www.britannica.com/biography/Julius-Caesar",
        "https://www.britannica.com/event/World-War-I",
        "https://www.britannica.com/event/French-Revolution",
        "https://www.britannica.com/biography/Christopher-Columbus",
        "https://www.britannica.com/topic/Roman-Empire"
      ]
    },

    // --- Theme 6: Music Legends ---
    {
      id: 6,
      theme: "Music Legends",
      questions: [
        { question: "The Beatles made their U.S. debut on The Ed Sullivan Show in what year?", correctAnswer: 1964, missingNumPlace: 2 },
        { question: "Elvis Presley was born in what year?", correctAnswer: 1935, missingNumPlace: 2 },
        { question: "Beyoncé released her debut solo album in what year?", correctAnswer: 2003, missingNumPlace: 2 },
        { question: "How many symphonies did Beethoven compose?", correctAnswer: 9, missingNumPlace: 0 },
        { question: "Mozart composed over how many works in his lifetime?", correctAnswer: 600, missingNumPlace: 2 },
        { question: "Michael Jackson’s Thriller album was released in what year?", correctAnswer: 1982, missingNumPlace: 2 },
        { question: "How many strings does a standard violin have?", correctAnswer: 4, missingNumPlace: 0 }
      ],
      sources: [
        "https://www.britannica.com/topic/the-Beatles",
        "https://www.britannica.com/biography/Elvis-Presley",
        "https://www.britannica.com/biography/Beyonce",
        "https://www.britannica.com/biography/Ludwig-van-Beethoven",
        "https://www.britannica.com/biography/Wolfgang-Amadeus-Mozart",
        "https://www.britannica.com/biography/Michael-Jackson",
        "https://www.britannica.com/art/violin-musical-instrument"
      ]
    },

    // --- Theme 7: Global Landmarks ---
    {
      id: 7,
      theme: "Global Landmarks",
      questions: [
        { question: "The Eiffel Tower was completed in what year?", correctAnswer: 1889, missingNumPlace: 2 },
        { question: "How many steps are there to reach the top of the Statue of Liberty’s crown?", correctAnswer: 354, missingNumPlace: 1 },
        { question: "Machu Picchu was built in the 15th century. Around what year?", correctAnswer: 1450, missingNumPlace: 2 },
        { question: "The Great Wall of China stretches about how many kilometers?", correctAnswer: 21000, missingNumPlace: 3 },
        { question: "The Taj Mahal was commissioned in what year?", correctAnswer: 1632, missingNumPlace: 2 },
        { question: "How many moai statues stand on Easter Island?", correctAnswer: 887, missingNumPlace: 1 },
        { question: "Christ the Redeemer in Rio stands how many meters tall?", correctAnswer: 30, missingNumPlace: 1 }
      ],
      sources: [
        "https://www.toureiffel.paris/en/the-monument/history",
        "https://www.nps.gov/stli/learn/historyculture/statue-of-liberty-facts.htm",
        "https://www.britannica.com/place/Machu-Picchu",
        "https://www.britannica.com/topic/Great-Wall-of-China",
        "https://www.britannica.com/topic/Taj-Mahal",
        "https://www.britannica.com/place/Easter-Island",
        "https://www.britannica.com/topic/Christ-the-Redeemer-statue-Rio-de-Janeiro-Brazil"
      ]
    },

    // --- Theme 8: Coffee & Tea ---
    {
      id: 8,
      theme: "Coffee & Tea",
      questions: [
        { question: "Coffee was first discovered in which century?", correctAnswer: 9, missingNumPlace: 0 },
        { question: "The ideal brewing temperature for coffee is approximately how many degrees Celsius?", correctAnswer: 96, missingNumPlace: 1 },
        { question: "How many cups of coffee are consumed worldwide each day (billions)?", correctAnswer: 2, missingNumPlace: 0 },
        { question: "Starbucks was founded in what year?", correctAnswer: 1971, missingNumPlace: 2 },
        { question: "How many varieties of tea are there (green, black, oolong, white, etc.)?", correctAnswer: 4, missingNumPlace: 0 },
        { question: "The Boston Tea Party took place in what year?", correctAnswer: 1773, missingNumPlace: 2 },
        { question: "The average caffeine content in a cup of coffee (mg)?", correctAnswer: 95, missingNumPlace: 1 }
      ],
      sources: [
        "https://www.ncausa.org/about-coffee/history-of-coffee",
        "https://www.britannica.com/topic/coffee-brewing-temperature",
        "https://www.ncausa.org/about-coffee/statistics",
        "https://www.britannica.com/topic/Starbucks",
        "https://www.britannica.com/topic/tea-beverage",
        "https://www.bostonteapartyship.com/the-tea-act",
        "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6346235/"
      ]
    },

    // --- Theme 9: Shakespeare & Theatre ---
    {
      id: 9,
      theme: "Shakespeare & Theatre",
      questions: [
        { question: "William Shakespeare was born in what year?", correctAnswer: 1564, missingNumPlace: 2 },
        { question: "How many sonnets did Shakespeare write?", correctAnswer: 154, missingNumPlace: 2 },
        { question: "The Globe Theatre opened in what year?", correctAnswer: 1599, missingNumPlace: 2 },
        { question: "How many plays are generally attributed to Shakespeare?", correctAnswer: 39, missingNumPlace: 1 },
        { question: "Shakespeare died in what year?", correctAnswer: 1616, missingNumPlace: 2 },
        { question: "How many acts are in most Shakespeare plays?", correctAnswer: 5, missingNumPlace: 0 },
        { question: "Hamlet is Shakespeare’s longest play, with about how many lines?", correctAnswer: 4000, missingNumPlace: 2 }
      ],
      sources: [
        "https://www.britannica.com/biography/William-Shakespeare",
        "https://www.britannica.com/topic/Shakespearean-sonnet",
        "https://www.britannica.com/topic/Globe-Theatre",
        "https://www.britannica.com/biography/William-Shakespeare",
        "https://www.britannica.com/biography/William-Shakespeare",
        "https://www.britannica.com/topic/Shakespearean-drama",
        "https://www.britannica.com/topic/Hamlet-by-Shakespeare"
      ]
    },
           // --- Theme 10: Inventions ---
    {
        id: 10,
        theme: "Inventions",
        questions: [
          { question: "The first iPhone was released in what year?", correctAnswer: 2007, missingNumPlace: 2 },
          { question: "The light bulb was patented by Thomas Edison in what year?", correctAnswer: 1879, missingNumPlace: 2 },
          { question: "The printing press was invented by Gutenberg around what year?", correctAnswer: 1440, missingNumPlace: 2 },
          { question: "The World Wide Web became publicly available in what year?", correctAnswer: 1991, missingNumPlace: 2 },
          { question: "The Wright brothers’ first powered flight took place in what year?", correctAnswer: 1903, missingNumPlace: 2 },
          { question: "The first successful polio vaccine was introduced in what year?", correctAnswer: 1955, missingNumPlace: 2 },
          { question: "How many elements are in the periodic table today?", correctAnswer: 118, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/",
          "https://www.britannica.com/biography/Thomas-Edison",
          "https://www.britannica.com/biography/Johannes-Gutenberg",
          "https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html",
          "https://www.britannica.com/biography/Wright-brothers",
          "https://www.historyofvaccines.org/timeline/polio",
          "https://www.rsc.org/periodic-table"
        ]
      },
  
      // --- Theme 11: Literature ---
      {
        id: 11,
        theme: "Literature",
        questions: [
          { question: "George Orwell’s 1984 was published in what year?", correctAnswer: 1949, missingNumPlace: 2 },
          { question: "How many lines are in a Shakespearean sonnet?", correctAnswer: 14, missingNumPlace: 1 },
          { question: "Homer’s Iliad has how many books (sections)?", correctAnswer: 24, missingNumPlace: 1 },
          { question: "The Nobel Prize in Literature has been awarded since what year?", correctAnswer: 1901, missingNumPlace: 2 },
          { question: "How many Harry Potter books are there?", correctAnswer: 7, missingNumPlace: 0 },
          { question: "Leo Tolstoy’s War and Peace was published in what year?", correctAnswer: 1869, missingNumPlace: 2 },
          { question: "Jane Austen published Pride and Prejudice in what year?", correctAnswer: 1813, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/biography/George-Orwell",
          "https://www.britannica.com/topic/Shakespearean-sonnet",
          "https://www.britannica.com/topic/Iliad-epic-by-Homer",
          "https://www.nobelprize.org/prizes/literature/",
          "https://www.britannica.com/topic/Harry-Potter",
          "https://www.britannica.com/biography/Leo-Tolstoy",
          "https://www.britannica.com/biography/Jane-Austen"
        ]
      },
  
      // --- Theme 12: Geography ---
      {
        id: 12,
        theme: "Geography",
        questions: [
          { question: "Mount Everest stands how many meters tall?", correctAnswer: 8848, missingNumPlace: 2 },
          { question: "The Nile River is about how many kilometers long?", correctAnswer: 6650, missingNumPlace: 2 },
          { question: "How many countries are members of the United Nations?", correctAnswer: 193, missingNumPlace: 1 },
          { question: "The Sahara Desert covers about how many square kilometers (millions)?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "Australia is divided into how many states and territories?", correctAnswer: 8, missingNumPlace: 0 },
          { question: "The Amazon rainforest spans how many countries?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "How many Great Lakes are there in North America?", correctAnswer: 5, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/place/Mount-Everest",
          "https://www.britannica.com/place/Nile-River",
          "https://www.un.org/en/about-us/member-states",
          "https://www.britannica.com/place/Sahara-desert",
          "https://www.britannica.com/place/Australia",
          "https://www.britannica.com/place/Amazon-Rainforest",
          "https://www.britannica.com/place/Great-Lakes"
        ]
      },
  
      // --- Theme 13: Mythology ---
      {
        id: 13,
        theme: "Mythology",
        questions: [
          { question: "In Greek mythology, how many labors did Hercules have to perform?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "Norse mythology speaks of how many worlds connected by Yggdrasil?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "The Olympian gods lived on which mountain? (digit: 1)", correctAnswer: 1, missingNumPlace: 0 },
          { question: "Zeus is often said to have how many siblings?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "The Trojan War was said to last how many years?", correctAnswer: 10, missingNumPlace: 1 },
          { question: "How many muses are in Greek mythology?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "How many heads did the Hydra have, according to most myths?", correctAnswer: 9, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/topic/Heracles",
          "https://www.britannica.com/topic/Norse-mythology",
          "https://www.britannica.com/topic/Olympus-Greek-mythology",
          "https://www.britannica.com/topic/Zeus",
          "https://www.britannica.com/topic/Trojan-War",
          "https://www.britannica.com/topic/Muse-Greek-mythology",
          "https://www.britannica.com/topic/Hydra-Greek-mythology"
        ]
      },
  
      // --- Theme 14: Food ---
      {
        id: 14,
        theme: "Food",
        questions: [
          { question: "How many herbs and spices are in KFC’s original recipe?", correctAnswer: 11, missingNumPlace: 1 },
          { question: "A baker’s dozen equals how many?", correctAnswer: 13, missingNumPlace: 1 },
          { question: "The world’s hottest chili pepper exceeds how many Scoville units (millions)?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "How many squares of chocolate are in a standard Hershey bar?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "Sushi originated in which country? (digit: 1)", correctAnswer: 1, missingNumPlace: 0 }, // representing "Japan"
          { question: "How many calories are in a Big Mac (approx.)?", correctAnswer: 550, missingNumPlace: 2 },
          { question: "A standard wine bottle holds how many milliliters?", correctAnswer: 750, missingNumPlace: 1 }
        ],
        sources: [
          "https://www.kfc.com/about",
          "https://www.britannica.com/topic/bakers-dozen",
          "https://www.guinnessworldrecords.com/world-records/hottest-chili",
          "https://www.hersheyland.com/products/hersheys-milk-chocolate-bar-15-oz-6-pack.html",
          "https://www.britannica.com/topic/sushi",
          "https://www.mcdonalds.com/us/en-us/product/big-mac.html",
          "https://www.britannica.com/topic/wine/Types-of-wine"
        ]
      },
  
      // --- Theme 15: Technology ---
      {
        id: 15,
        theme: "Technology",
        questions: [
          { question: "The first email was sent in what year?", correctAnswer: 1971, missingNumPlace: 2 },
          { question: "How many characters were originally allowed in a Twitter tweet?", correctAnswer: 140, missingNumPlace: 2 },
          { question: "Google was founded in what year?", correctAnswer: 1998, missingNumPlace: 2 },
          { question: "The PlayStation 2 is the best-selling console, selling how many million units?", correctAnswer: 155, missingNumPlace: 2 },
          { question: "Facebook was founded in what year?", correctAnswer: 2004, missingNumPlace: 2 },
          { question: "The Apple Macintosh debuted in what year?", correctAnswer: 1984, missingNumPlace: 2 },
          { question: "How many bytes are in a kilobyte (traditional)?", correctAnswer: 1024, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.raytomlinson.com/about/",
          "https://www.britannica.com/topic/Twitter",
          "https://www.britannica.com/topic/Google-Inc",
          "https://www.britannica.com/topic/PlayStation-video-game-console",
          "https://www.britannica.com/topic/Facebook",
          "https://www.britannica.com/topic/Macintosh-computer",
          "https://www.britannica.com/technology/kilobyte"
        ]
      },
  
      // --- Theme 16: Weather ---
      {
        id: 16,
        theme: "Weather",
        questions: [
          { question: "Water freezes at what temperature in Celsius?", correctAnswer: 0, missingNumPlace: 0 },
          { question: "A hurricane is classified as Category 5 at what wind speed (mph)?", correctAnswer: 157, missingNumPlace: 2 },
          { question: "How many cloud types are officially recognized by the World Meteorological Organization?", correctAnswer: 10, missingNumPlace: 1 },
          { question: "The highest recorded temperature on Earth is how many Celsius?", correctAnswer: 56.7, missingNumPlace: 1 },
          { question: "How many millibars are standard sea level pressure?", correctAnswer: 1013, missingNumPlace: 2 },
          { question: "How many main climate zones exist on Earth?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "On average, how many tornadoes hit the U.S. each year?", correctAnswer: 1200, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/science/freezing-point",
          "https://www.nhc.noaa.gov/aboutsshws.php",
          "https://cloudatlas.wmo.int/en/cloud-classification.html",
          "https://www.britannica.com/science/temperature",
          "https://www.britannica.com/science/atmospheric-pressure",
          "https://www.britannica.com/science/climate-meteorology",
          "https://www.noaa.gov/jetstream/tornadoes"
        ]
      },
  
      // --- Theme 17: Sports ---
      {
        id: 17,
        theme: "Sports",
        questions: [
          { question: "How many players are on a soccer team on the field?", correctAnswer: 11, missingNumPlace: 1 },
          { question: "Basketball hoops are how many feet high?", correctAnswer: 10, missingNumPlace: 1 },
          { question: "Baseball has how many innings in a standard game?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "An Olympic swimming pool is how many meters long?", correctAnswer: 50, missingNumPlace: 1 },
          { question: "How many points is a touchdown worth in American football?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "Tennis is scored in sets. How many sets do women play in Grand Slam matches (best of)?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "How many players are on the court in a volleyball team?", correctAnswer: 6, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.fifa.com/",
          "https://www.britannica.com/sports/basketball",
          "https://www.mlb.com/",
          "https://www.fina.org/",
          "https://www.nfl.com/",
          "https://www.itftennis.com/",
          "https://www.britannica.com/sports/volleyball"
        ]
      },
  
      // --- Theme 18: Art ---
      {
        id: 18,
        theme: "Art",
        questions: [
          { question: "The Mona Lisa was painted by Leonardo da Vinci around what year?", correctAnswer: 1503, missingNumPlace: 2 },
          { question: "Van Gogh painted Starry Night in what year?", correctAnswer: 1889, missingNumPlace: 2 },
          { question: "How many soup cans are in Andy Warhol’s famous series?", correctAnswer: 32, missingNumPlace: 1 },
          { question: "Michelangelo painted the Sistine Chapel ceiling in what century? (digit)", correctAnswer: 16, missingNumPlace: 1 },
          { question: "Picasso’s Guernica was painted in what year?", correctAnswer: 1937, missingNumPlace: 2 },
          { question: "How many panels make up Hieronymus Bosch’s The Garden of Earthly Delights?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "How many versions of Monet’s Water Lilies exist (approx.)?", correctAnswer: 250, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/topic/Mona-Lisa-painting",
          "https://www.moma.org/collection/works/79802",
          "https://www.warhol.org/",
          "https://www.britannica.com/topic/Sistine-Chapel-ceiling-painting-by-Michelangelo",
          "https://www.britannica.com/topic/Guernica-painting-by-Picasso",
          "https://www.britannica.com/topic/Garden-of-Earthly-Delights-by-Bosch",
          "https://www.musee-orangerie.fr/en/artworks/water-lilies"
        ]
      },
  
      // --- Theme 19: Exploration ---
      {
        id: 19,
        theme: "Exploration",
        questions: [
          { question: "Neil Armstrong first set foot on the Moon in what year?", correctAnswer: 1969, missingNumPlace: 2 },
          { question: "Ferdinand Magellan’s expedition completed the first circumnavigation in what year?", correctAnswer: 1522, missingNumPlace: 2 },
          { question: "How many voyages did Columbus make across the Atlantic?", correctAnswer: 4, missingNumPlace: 0 },
          { question: "The Lewis and Clark Expedition began in what year?", correctAnswer: 1804, missingNumPlace: 2 },
          { question: "The South Pole was first reached in what year?", correctAnswer: 1911, missingNumPlace: 2 },
          { question: "Mount Everest was first summited in what year?", correctAnswer: 1953, missingNumPlace: 2 },
          { question: "The Apollo 13 mission launched in what year?", correctAnswer: 1970, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.nasa.gov/mission_pages/apollo/missions/apollo11.html",
          "https://www.britannica.com/biography/Ferdinand-Magellan",
          "https://www.britannica.com/biography/Christopher-Columbus",
          "https://www.britannica.com/event/Lewis-and-Clark-Expedition",
          "https://www.britannica.com/place/South-Pole",
          "https://www.britannica.com/place/Mount-Everest",
          "https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html"
        ]
      },
  
            // --- Theme 20: Medicine & Health ---
    {
        id: 20,
        theme: "Medicine & Health",
        questions: [
          { question: "Alexander Fleming discovered penicillin in what year?", correctAnswer: 1928, missingNumPlace: 2 },
          { question: "How many bones make up the human skull?", correctAnswer: 22, missingNumPlace: 1 },
          { question: "The human body has how many pairs of chromosomes?", correctAnswer: 23, missingNumPlace: 1 },
          { question: "How many primary tastes are there traditionally recognized?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "The average adult heart beats how many times per day?", correctAnswer: 100000, missingNumPlace: 2 },
          { question: "In what year was insulin first used to treat diabetes?", correctAnswer: 1922, missingNumPlace: 2 },
          { question: "How many lobes does the human brain have?", correctAnswer: 4, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/biography/Alexander-Fleming",
          "https://www.britannica.com/science/human-skeleton/Skull",
          "https://www.genome.gov/genetics-glossary/Chromosome",
          "https://www.britannica.com/science/taste",
          "https://www.heart.org/en/healthy-living/healthy-lifestyle/childrens-health/heart-facts-for-kids",
          "https://www.britannica.com/science/insulin-hormone",
          "https://www.britannica.com/science/human-nervous-system"
        ]
      },
  
      // --- Theme 21: Transportation ---
      {
        id: 21,
        theme: "Transportation",
        questions: [
          { question: "The first U.S. transcontinental railroad was completed in what year?", correctAnswer: 1869, missingNumPlace: 2 },
          { question: "How many wheels are on a typical semi-truck in the U.S.?", correctAnswer: 18, missingNumPlace: 1 },
          { question: "How many passengers can a Boeing 747 carry (approx.)?", correctAnswer: 416, missingNumPlace: 2 },
          { question: "The Channel Tunnel connects the UK and France. How many kilometers long is it?", correctAnswer: 50, missingNumPlace: 1 },
          { question: "The Model T Ford was first produced in what year?", correctAnswer: 1908, missingNumPlace: 2 },
          { question: "How many New York City subway stations are there (approx.)?", correctAnswer: 472, missingNumPlace: 2 },
          { question: "Japan’s Shinkansen trains can reach speeds of how many km/h?", correctAnswer: 320, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/event/Transcontinental-Railroad",
          "https://www.britannica.com/technology/truck-vehicle",
          "https://www.britannica.com/technology/Boeing-747",
          "https://www.getlinkgroup.com/the-channel-tunnel/",
          "https://www.britannica.com/topic/Model-T",
          "https://new.mta.info/",
          "https://global.japanrailway.com/"
        ]
      },
  
      // --- Theme 22: Fashion ---
      {
        id: 22,
        theme: "Fashion",
        questions: [
          { question: "Coco Chanel introduced her iconic No. 5 perfume in what year?", correctAnswer: 1921, missingNumPlace: 2 },
          { question: "How many colors are in the Louis Vuitton monogram logo?", correctAnswer: 2, missingNumPlace: 0 },
          { question: "In what year did Christian Dior launch the New Look?", correctAnswer: 1947, missingNumPlace: 2 },
          { question: "How many rings are in the Gucci logo?", correctAnswer: 2, missingNumPlace: 0 },
          { question: "New York Fashion Week officially began in what decade? (digit)", correctAnswer: 1940, missingNumPlace: 2 },
          { question: "How many pairs of jeans are estimated to be sold worldwide each year (billions)?", correctAnswer: 1.2, missingNumPlace: 0 },
          { question: "The first Victoria’s Secret fashion show was held in what year?", correctAnswer: 1995, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.chanel.com/us/fragrance/p/116500/n5-eau-de-parfum-spray/",
          "https://eu.louisvuitton.com/eng-e1/homepage",
          "https://www.britannica.com/biography/Christian-Dior",
          "https://www.gucci.com/us/en/",
          "https://cfda.com/resources/the-history-of-nyfw",
          "https://fashionunited.com/",
          "https://www.victoriassecret.com/"
        ]
      },
  
      // --- Theme 23: Languages ---
      {
        id: 23,
        theme: "Languages",
        questions: [
          { question: "How many official languages does the United Nations have?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "Mandarin Chinese has roughly how many native speakers (billions)?", correctAnswer: 1, missingNumPlace: 0 },
          { question: "How many letters are in the English alphabet?", correctAnswer: 26, missingNumPlace: 1 },
          { question: "How many countries have Spanish as an official language?", correctAnswer: 20, missingNumPlace: 1 },
          { question: "The Rosetta Stone features how many languages?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "The word 'alphabet' comes from the first how many Greek letters?", correctAnswer: 2, missingNumPlace: 0 },
          { question: "How many official languages are in Switzerland?", correctAnswer: 4, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.un.org/en/our-work/official-languages",
          "https://www.ethnologue.com/",
          "https://www.britannica.com/topic/English-language",
          "https://www.britannica.com/topic/Spanish-language",
          "https://www.britannica.com/topic/Rosetta-Stone",
          "https://www.britannica.com/topic/alphabet-writing-system",
          "https://www.britannica.com/place/Switzerland"
        ]
      },
  
      // --- Theme 24: Mathematics ---
      {
        id: 24,
        theme: "Mathematics",
        questions: [
          { question: "Pi is approximately equal to how many (two decimals)?", correctAnswer: 3.14, missingNumPlace: 2 },
          { question: "A triangle’s angles add up to how many degrees?", correctAnswer: 180, missingNumPlace: 2 },
          { question: "How many sides does a dodecagon have?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "How many prime numbers are there under 100?", correctAnswer: 25, missingNumPlace: 1 },
          { question: "Euler’s number e is approximately what to two decimals?", correctAnswer: 2.72, missingNumPlace: 2 },
          { question: "How many zeros are in a googol?", correctAnswer: 100, missingNumPlace: 2 },
          { question: "How many degrees are in a circle?", correctAnswer: 360, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/topic/pi-mathematics",
          "https://www.britannica.com/science/triangle",
          "https://www.britannica.com/topic/polygon",
          "https://primes.utm.edu/",
          "https://www.britannica.com/topic/e-mathematics",
          "https://www.britannica.com/science/googol",
          "https://www.britannica.com/science/circle"
        ]
      },
  
      // --- Theme 25: Architecture ---
      {
        id: 25,
        theme: "Architecture",
        questions: [
          { question: "The Eiffel Tower was completed in what year?", correctAnswer: 1889, missingNumPlace: 2 },
          { question: "How many floors are in the Empire State Building?", correctAnswer: 102, missingNumPlace: 2 },
          { question: "How many columns are in the Parthenon?", correctAnswer: 46, missingNumPlace: 1 },
          { question: "The Burj Khalifa stands how many meters tall?", correctAnswer: 828, missingNumPlace: 2 },
          { question: "How many arches make up the Roman Colosseum’s outer wall?", correctAnswer: 80, missingNumPlace: 1 },
          { question: "The Great Pyramid of Giza was originally how many meters tall?", correctAnswer: 146, missingNumPlace: 2 },
          { question: "How many rooms are in Buckingham Palace (approx.)?", correctAnswer: 775, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.toureiffel.paris/en/the-monument",
          "https://www.esbnyc.com/",
          "https://www.britannica.com/topic/Parthenon",
          "https://www.britannica.com/topic/Burj-Khalifa",
          "https://www.britannica.com/topic/Colosseum",
          "https://www.britannica.com/topic/Pyramids-of-Giza",
          "https://www.rct.uk/visit/buckingham-palace"
        ]
      },
  
      // --- Theme 26: Space Exploration ---
      {
        id: 26,
        theme: "Space Exploration",
        questions: [
          { question: "The first human in space was Yuri Gagarin in what year?", correctAnswer: 1961, missingNumPlace: 2 },
          { question: "Apollo 11 landed on the Moon in what year?", correctAnswer: 1969, missingNumPlace: 2 },
          { question: "The Hubble Space Telescope was launched in what year?", correctAnswer: 1990, missingNumPlace: 2 },
          { question: "How many Space Shuttle missions were flown?", correctAnswer: 135, missingNumPlace: 2 },
          { question: "The International Space Station has been inhabited since what year?", correctAnswer: 2000, missingNumPlace: 2 },
          { question: "How many Mars rovers have NASA landed successfully (as of 2023)?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "Voyager 1 was launched in what year?", correctAnswer: 1977, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/biography/Yuri-Gagarin",
          "https://www.nasa.gov/mission_pages/apollo/apollo11.html",
          "https://www.nasa.gov/mission/hubble",
          "https://www.nasa.gov/mission/shuttle",
          "https://www.nasa.gov/mission/iss",
          "https://mars.nasa.gov/",
          "https://www.nasa.gov/mission/voyager"
        ]
      },
  
      // --- Theme 27: Holidays ---
      {
        id: 27,
        theme: "Holidays",
        questions: [
          { question: "Christmas is celebrated on what date in December?", correctAnswer: 25, missingNumPlace: 1 },
          { question: "How many days are in Hanukkah?", correctAnswer: 8, missingNumPlace: 0 },
          { question: "Independence Day in the United States is on what date in July?", correctAnswer: 4, missingNumPlace: 0 },
          { question: "How many days are in Ramadan (approx.)?", correctAnswer: 30, missingNumPlace: 1 },
          { question: "New Year’s Eve falls on what date in December?", correctAnswer: 31, missingNumPlace: 1 },
          { question: "Halloween is celebrated on what date in October?", correctAnswer: 31, missingNumPlace: 1 },
          { question: "Easter Sunday can fall in which two months? (digit)", correctAnswer: 4, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/topic/Christmas",
          "https://www.britannica.com/topic/Hanukkah",
          "https://www.britannica.com/topic/Independence-Day-United-States-holiday",
          "https://www.britannica.com/topic/Ramadan",
          "https://www.britannica.com/topic/New-Years-Eve",
          "https://www.britannica.com/topic/Halloween",
          "https://www.britannica.com/topic/Easter-holiday"
        ]
      },
  
      // --- Theme 28: Economics ---
      {
        id: 28,
        theme: "Economics",
        questions: [
          { question: "The Great Depression began in what year?", correctAnswer: 1929, missingNumPlace: 2 },
          { question: "How many member countries are in the European Union?", correctAnswer: 27, missingNumPlace: 1 },
          { question: "How many U.S. Federal Reserve Banks are there?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "GDP stands for Gross Domestic Product. How many words is that?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "The euro was introduced in what year?", correctAnswer: 1999, missingNumPlace: 2 },
          { question: "The Dow Jones Industrial Average tracks how many companies?", correctAnswer: 30, missingNumPlace: 1 },
          { question: "How many digits are in the U.S. Social Security Number?", correctAnswer: 9, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/event/Great-Depression",
          "https://european-union.europa.eu/",
          "https://www.federalreserve.gov/aboutthefed.htm",
          "https://www.britannica.com/topic/gross-domestic-product",
          "https://www.ecb.europa.eu/euro/intro/html/index.en.html",
          "https://www.britannica.com/topic/Dow-Jones-Average",
          "https://www.ssa.gov/"
        ]
      },
  
      // --- Theme 29: Journalism ---
      {
        id: 29,
        theme: "Journalism",
        questions: [
          { question: "The New York Times was founded in what year?", correctAnswer: 1851, missingNumPlace: 2 },
          { question: "How many letters are in the word 'news'?", correctAnswer: 4, missingNumPlace: 0 },
          { question: "The Pulitzer Prizes were first awarded in what year?", correctAnswer: 1917, missingNumPlace: 2 },
          { question: "How many U.S. presidents have been journalists before politics?", correctAnswer: 2, missingNumPlace: 0 },
          { question: "How many major TV networks are traditionally considered the Big Three in the U.S.?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "The Watergate scandal reporting won how many Pulitzer Prizes?", correctAnswer: 1, missingNumPlace: 0 },
          { question: "Reuters news agency was founded in what year?", correctAnswer: 1851, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.nytimes.com/",
          "https://www.pulitzer.org/",
          "https://www.britannica.com/topic/Pulitzer-Prize",
          "https://www.whitehousehistory.org/",
          "https://www.britannica.com/topic/television-in-the-United-States",
          "https://www.washingtonpost.com/wp-srv/onpolitics/watergate/specialreports/watergate.htm",
          "https://www.reuters.com/"
        ]
      },

    // --- Theme 30: Philosophy ---
    {
        id: 30,
        theme: "Philosophy",
        questions: [
          { question: "Plato founded the Academy in Athens around what year BC?", correctAnswer: 387, missingNumPlace: 2 },
          { question: "Aristotle tutored which famous Macedonian king? (digit of his name length)", correctAnswer: 9, missingNumPlace: 0 },
          { question: "How many meditations are in Marcus Aurelius’s 'Meditations'?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "Descartes wrote 'I think, therefore I am' in what century? (digit)", correctAnswer: 17, missingNumPlace: 1 },
          { question: "Kant’s 'Critique of Pure Reason' was first published in what year?", correctAnswer: 1781, missingNumPlace: 2 },
          { question: "Nietzsche declared 'God is dead' in what year?", correctAnswer: 1882, missingNumPlace: 2 },
          { question: "Wittgenstein’s 'Tractatus' was published in what year?", correctAnswer: 1921, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/topic/Academy-ancient-school-Athens",
          "https://www.britannica.com/biography/Aristotle",
          "https://www.britannica.com/biography/Marcus-Aurelius-Roman-emperor",
          "https://www.britannica.com/biography/Rene-Descartes",
          "https://www.britannica.com/topic/Critique-of-Pure-Reason",
          "https://www.britannica.com/biography/Friedrich-Nietzsche",
          "https://www.britannica.com/biography/Ludwig-Wittgenstein"
        ]
      },
  
      // --- Theme 31: Famous Battles ---
      {
        id: 31,
        theme: "Famous Battles",
        questions: [
          { question: "The Battle of Hastings took place in what year?", correctAnswer: 1066, missingNumPlace: 2 },
          { question: "The Battle of Waterloo occurred in what year?", correctAnswer: 1815, missingNumPlace: 2 },
          { question: "How many days did the Battle of Gettysburg last?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "The Battle of Thermopylae involved how many Spartans (approx.)?", correctAnswer: 300, missingNumPlace: 2 },
          { question: "The Battle of Stalingrad lasted how many months?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "The Battle of Agincourt took place in what year?", correctAnswer: 1415, missingNumPlace: 2 },
          { question: "The Battle of Midway was fought in what year?", correctAnswer: 1942, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/event/Battle-of-Hastings",
          "https://www.britannica.com/event/Battle-of-Waterloo",
          "https://www.britannica.com/event/Battle-of-Gettysburg",
          "https://www.britannica.com/event/Battle-of-Thermopylae",
          "https://www.britannica.com/event/Battle-of-Stalingrad",
          "https://www.britannica.com/event/Battle-of-Agincourt",
          "https://www.britannica.com/event/Battle-of-Midway"
        ]
      },
  
      // --- Theme 32: Politics ---
      {
        id: 32,
        theme: "Politics",
        questions: [
          { question: "The U.S. Constitution was signed in what year?", correctAnswer: 1787, missingNumPlace: 2 },
          { question: "How many amendments are in the U.S. Constitution?", correctAnswer: 27, missingNumPlace: 1 },
          { question: "How many members are in the U.S. Senate?", correctAnswer: 100, missingNumPlace: 2 },
          { question: "How many justices sit on the U.S. Supreme Court?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "The United Nations was founded in what year?", correctAnswer: 1945, missingNumPlace: 2 },
          { question: "The Magna Carta was signed in what year?", correctAnswer: 1215, missingNumPlace: 2 },
          { question: "How many electoral votes are needed to win the U.S. presidency?", correctAnswer: 270, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.archives.gov/founding-docs/constitution",
          "https://constitution.congress.gov/constitution/amendments/",
          "https://www.senate.gov/",
          "https://www.supremecourt.gov/",
          "https://www.un.org/en/about-us/history-of-the-un",
          "https://www.britannica.com/topic/Magna-Carta",
          "https://www.archives.gov/electoral-college/roles"
        ]
      },
  
      // --- Theme 33: Television ---
      {
        id: 33,
        theme: "Television",
        questions: [
          { question: "The first television broadcast took place in what year?", correctAnswer: 1928, missingNumPlace: 2 },
          { question: "How many seasons did 'Friends' run?", correctAnswer: 10, missingNumPlace: 1 },
          { question: "The Simpsons debuted in what year?", correctAnswer: 1989, missingNumPlace: 2 },
          { question: "Breaking Bad ran for how many seasons?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "Game of Thrones aired how many seasons?", correctAnswer: 8, missingNumPlace: 0 },
          { question: "The Emmy Awards were first presented in what year?", correctAnswer: 1949, missingNumPlace: 2 },
          { question: "How many episodes of 'Seinfeld' were produced?", correctAnswer: 180, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/technology/television",
          "https://www.imdb.com/title/tt0108778/",
          "https://www.imdb.com/title/tt0096697/",
          "https://www.imdb.com/title/tt0903747/",
          "https://www.imdb.com/title/tt0944947/",
          "https://www.emmys.com/about",
          "https://www.imdb.com/title/tt0098904/"
        ]
      },
  
      // --- Theme 34: Computers & Internet ---
      {
        id: 34,
        theme: "Computers & Internet",
        questions: [
          { question: "The World Wide Web was invented in what year?", correctAnswer: 1989, missingNumPlace: 2 },
          { question: "How many bits are in a byte?", correctAnswer: 8, missingNumPlace: 0 },
          { question: "Windows 95 was released in what year?", correctAnswer: 1995, missingNumPlace: 2 },
          { question: "Google was founded in what year?", correctAnswer: 1998, missingNumPlace: 2 },
          { question: "How many gigabytes are in a terabyte?", correctAnswer: 1024, missingNumPlace: 2 },
          { question: "The first iPhone was released in what year?", correctAnswer: 2007, missingNumPlace: 2 },
          { question: "How many characters fit in a Twitter post originally?", correctAnswer: 140, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.w3.org/People/Berners-Lee/",
          "https://www.britannica.com/technology/byte",
          "https://www.britannica.com/technology/Microsoft-Corporation",
          "https://about.google/",
          "https://www.britannica.com/technology/computer-memory",
          "https://www.britannica.com/topic/iPhone",
          "https://www.britannica.com/topic/Twitter"
        ]
      },
  
      // --- Theme 35: Education ---
      {
        id: 35,
        theme: "Education",
        questions: [
          { question: "Harvard University was founded in what year?", correctAnswer: 1636, missingNumPlace: 2 },
          { question: "How many years of primary education are standard in the U.S.?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "The first university in the world, University of Bologna, was founded in what year?", correctAnswer: 1088, missingNumPlace: 2 },
          { question: "Oxford University traces teaching back to what century? (digit)", correctAnswer: 11, missingNumPlace: 1 },
          { question: "The SAT college entrance exam was first administered in what year?", correctAnswer: 1926, missingNumPlace: 2 },
          { question: "How many Nobel Prizes in Literature are awarded annually?", correctAnswer: 1, missingNumPlace: 0 },
          { question: "How many Ivy League schools are there?", correctAnswer: 8, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.harvard.edu/about/history/",
          "https://www.britannica.com/topic/education",
          "https://www.britannica.com/topic/University-of-Bologna",
          "https://www.britannica.com/topic/University-of-Oxford",
          "https://www.britannica.com/topic/SAT-college-admissions-test",
          "https://www.nobelprize.org/prizes/lists/all-nobel-prizes-in-literature/",
          "https://www.ivyleague.com/"
        ]
      },
  
      // --- Theme 36: Transportation History ---
      {
        id: 36,
        theme: "Transportation History",
        questions: [
          { question: "The first steam locomotive was built in what year?", correctAnswer: 1804, missingNumPlace: 2 },
          { question: "The Titanic sank in what year?", correctAnswer: 1912, missingNumPlace: 2 },
          { question: "The first subway opened in London in what year?", correctAnswer: 1863, missingNumPlace: 2 },
          { question: "The first transatlantic flight occurred in what year?", correctAnswer: 1919, missingNumPlace: 2 },
          { question: "The Ford Motor Company was founded in what year?", correctAnswer: 1903, missingNumPlace: 2 },
          { question: "The first automobile patent was issued in what year?", correctAnswer: 1886, missingNumPlace: 2 },
          { question: "The Concorde’s first flight was in what year?", correctAnswer: 1969, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/technology/locomotive",
          "https://www.britannica.com/topic/Titanic",
          "https://www.britannica.com/topic/London-Underground",
          "https://www.britannica.com/biography/John-Alcock-and-Arthur-Whitten-Brown",
          "https://www.britannica.com/topic/Ford-Motor-Company",
          "https://www.britannica.com/technology/automobile",
          "https://www.britannica.com/topic/Concorde-aircraft"
        ]
      },
  
      // --- Theme 37: Food & Cuisine ---
      {
        id: 37,
        theme: "Food & Cuisine",
        questions: [
          { question: "How many herbs and spices are in KFC’s secret recipe?", correctAnswer: 11, missingNumPlace: 1 },
          { question: "A traditional sushi roll is wrapped in how many layers of nori?", correctAnswer: 1, missingNumPlace: 0 },
          { question: "How many Michelin stars can a restaurant earn at maximum?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "How many minutes does it take to boil a soft-boiled egg?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "The world’s largest pizza was how many meters in diameter? (approx.)", correctAnswer: 38, missingNumPlace: 1 },
          { question: "How many varieties of apples are grown worldwide?", correctAnswer: 7500, missingNumPlace: 2 },
          { question: "The Scoville scale measures the heat of what? (digit for count)", correctAnswer: 1, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.kfc.com/",
          "https://www.britannica.com/topic/sushi",
          "https://guide.michelin.com/",
          "https://www.britannica.com/topic/egg-food",
          "https://www.guinnessworldrecords.com/",
          "https://www.usapple.org/",
          "https://www.britannica.com/science/Scoville-test"
        ]
      },
  
      // --- Theme 38: Environment & Nature ---
      {
        id: 38,
        theme: "Environment & Nature",
        questions: [
          { question: "The Amazon rainforest spans how many countries?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "How many Great Lakes are there?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "The ozone layer is found in which atmosphere layer? (digit of word length)", correctAnswer: 9, missingNumPlace: 0 },
          { question: "How many national parks are in the United States?", correctAnswer: 63, missingNumPlace: 1 },
          { question: "The Kyoto Protocol was signed in what year?", correctAnswer: 1997, missingNumPlace: 2 },
          { question: "How many major biomes exist on Earth?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "Earth Day was first celebrated in what year?", correctAnswer: 1970, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/place/Amazon-Rainforest",
          "https://www.britannica.com/place/Great-Lakes",
          "https://www.britannica.com/science/ozone-layer",
          "https://www.nps.gov/aboutus/national-park-system.htm",
          "https://unfccc.int/kyoto_protocol",
          "https://www.britannica.com/science/biome",
          "https://www.earthday.org/history/"
        ]
      },
  
      // --- Theme 39: Literature Classics ---
      {
        id: 39,
        theme: "Literature Classics",
        questions: [
          { question: "Homer’s 'Iliad' was set during which war? (digit for number of years fought)", correctAnswer: 10, missingNumPlace: 1 },
          { question: "Shakespeare wrote how many sonnets?", correctAnswer: 154, missingNumPlace: 2 },
          { question: "Jane Austen’s 'Pride and Prejudice' was published in what year?", correctAnswer: 1813, missingNumPlace: 2 },
          { question: "Leo Tolstoy’s 'War and Peace' was published in what year?", correctAnswer: 1869, missingNumPlace: 2 },
          { question: "George Orwell’s '1984' was published in what year?", correctAnswer: 1949, missingNumPlace: 2 },
          { question: "Charles Dickens wrote how many novels?", correctAnswer: 15, missingNumPlace: 1 },
          { question: "The Odyssey is divided into how many books?", correctAnswer: 24, missingNumPlace: 1 }
        ],
        sources: [
          "https://www.britannica.com/topic/Iliad-epic-by-Homer",
          "https://www.britannica.com/biography/William-Shakespeare",
          "https://www.britannica.com/topic/Pride-and-Prejudice",
          "https://www.britannica.com/topic/War-and-Peace",
          "https://www.britannica.com/topic/Nineteen-Eighty-four",
          "https://www.britannica.com/biography/Charles-Dickens",
          "https://www.britannica.com/topic/Odyssey-epic-by-Homer"
        ]
      },
  
          // --- Theme 40: Science Discoveries ---
    {
        id: 40,
        theme: "Science Discoveries",
        questions: [
          { question: "Newton published 'Principia Mathematica' in what year?", correctAnswer: 1687, missingNumPlace: 2 },
          { question: "Einstein’s theory of special relativity was introduced in what year?", correctAnswer: 1905, missingNumPlace: 2 },
          { question: "How many elements are in the modern periodic table?", correctAnswer: 118, missingNumPlace: 2 },
          { question: "The structure of DNA was discovered in what year?", correctAnswer: 1953, missingNumPlace: 2 },
          { question: "The Hubble Space Telescope was launched in what year?", correctAnswer: 1990, missingNumPlace: 2 },
          { question: "How many laws of motion did Newton propose?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "The discovery of penicillin was in what year?", correctAnswer: 1928, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/topic/Principia-Mathematica",
          "https://www.britannica.com/biography/Albert-Einstein",
          "https://www.britannica.com/science/periodic-table",
          "https://www.britannica.com/science/DNA",
          "https://www.nasa.gov/content/goddard/hubble-space-telescope-facts",
          "https://www.britannica.com/biography/Isaac-Newton",
          "https://www.britannica.com/biography/Alexander-Fleming"
        ]
      },
  
      // --- Theme 41: Music Instruments ---
      {
        id: 41,
        theme: "Music Instruments",
        questions: [
          { question: "A standard piano has how many keys?", correctAnswer: 88, missingNumPlace: 1 },
          { question: "A violin typically has how many strings?", correctAnswer: 4, missingNumPlace: 0 },
          { question: "How many valves does a standard trumpet have?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "How many strings are on a standard guitar?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "A standard drum kit has how many drums? (basic set)", correctAnswer: 5, missingNumPlace: 0 },
          { question: "A flute is pitched in what key? (digit for number of letters)", correctAnswer: 1, missingNumPlace: 0 },
          { question: "How many pedals does a grand piano have?", correctAnswer: 3, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/art/piano",
          "https://www.britannica.com/art/violin",
          "https://www.britannica.com/art/trumpet-musical-instrument",
          "https://www.britannica.com/art/guitar",
          "https://www.britannica.com/art/drum-musical-instrument",
          "https://www.britannica.com/art/flute-musical-instrument",
          "https://www.britannica.com/art/piano"
        ]
      },
  
      // --- Theme 42: Astronomy Milestones ---
      {
        id: 42,
        theme: "Astronomy Milestones",
        questions: [
          { question: "The first manned moon landing was in what year?", correctAnswer: 1969, missingNumPlace: 2 },
          { question: "How many planets are in the solar system?", correctAnswer: 8, missingNumPlace: 0 },
          { question: "The first exoplanet was discovered in what year?", correctAnswer: 1992, missingNumPlace: 2 },
          { question: "The James Webb Space Telescope launched in what year?", correctAnswer: 2021, missingNumPlace: 2 },
          { question: "Halley’s Comet appears every how many years (approx.)?", correctAnswer: 76, missingNumPlace: 1 },
          { question: "The Milky Way has how many stars (in hundreds of billions)?", correctAnswer: 200, missingNumPlace: 2 },
          { question: "The first image of a black hole was published in what year?", correctAnswer: 2019, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.nasa.gov/mission_pages/apollo/apollo11.html",
          "https://solarsystem.nasa.gov/planets/overview/",
          "https://www.nobelprize.org/prizes/physics/2019/summary/",
          "https://www.nasa.gov/mission/webb",
          "https://www.esa.int/Science_Exploration/Space_Science/Herschel/Halley_s_comet",
          "https://www.nasa.gov/",
          "https://eventhorizontelescope.org/"
        ]
      },
  
      // --- Theme 43: Mythical Creatures ---
      {
        id: 43,
        theme: "Mythical Creatures",
        questions: [
          { question: "The Hydra had how many heads according to myth?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "Pegasus was what type of creature? (digit of word length)", correctAnswer: 7, missingNumPlace: 0 },
          { question: "Cerberus guarded Hades with how many heads?", correctAnswer: 3, missingNumPlace: 0 },
          { question: "The Phoenix is reborn after how many years (approx.)?", correctAnswer: 500, missingNumPlace: 2 },
          { question: "How many labors did Hercules complete?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "Unicorns appear in how many mentions in the King James Bible?", correctAnswer: 9, missingNumPlace: 0 },
          { question: "Dragons are prominent in how many Chinese zodiac animals?", correctAnswer: 1, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/topic/Hydra-Greek-mythology",
          "https://www.britannica.com/topic/Pegasus-Greek-mythology",
          "https://www.britannica.com/topic/Cerberus",
          "https://www.britannica.com/topic/Phoenix-mythological-bird",
          "https://www.britannica.com/topic/Heracles",
          "https://www.kingjamesbibleonline.org/",
          "https://www.britannica.com/topic/dragon-mythological-creature"
        ]
      },
  
      // --- Theme 44: Board Games ---
      {
        id: 44,
        theme: "Board Games",
        questions: [
          { question: "Chess originated in which century?", correctAnswer: 6, missingNumPlace: 0 },
          { question: "How many squares are on a chessboard?", correctAnswer: 64, missingNumPlace: 1 },
          { question: "Monopoly was first published in what year?", correctAnswer: 1935, missingNumPlace: 2 },
          { question: "Scrabble uses how many letter tiles in English?", correctAnswer: 100, missingNumPlace: 2 },
          { question: "The board game Go originated in which country? (digit of name length)", correctAnswer: 5, missingNumPlace: 0 },
          { question: "Clue (Cluedo) was invented in what year?", correctAnswer: 1943, missingNumPlace: 2 },
          { question: "How many different tetrominoes are there in Tetris?", correctAnswer: 7, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/topic/chess",
          "https://www.britannica.com/topic/Monopoly-board-game",
          "https://www.britannica.com/topic/Scrabble",
          "https://www.britannica.com/topic/Go-game",
          "https://www.britannica.com/topic/Clue-board-game",
          "https://www.britannica.com/topic/Tetris"
        ]
      },
  
      // --- Theme 45: Global Festivals ---
      {
        id: 45,
        theme: "Global Festivals",
        questions: [
          { question: "Oktoberfest in Munich begins in which month? (digit of month)", correctAnswer: 9, missingNumPlace: 0 },
          { question: "The Carnival of Rio attracts how many visitors annually (millions)?", correctAnswer: 2, missingNumPlace: 0 },
          { question: "Diwali is celebrated in how many days?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "The Running of the Bulls occurs in Pamplona in what month? (digit)", correctAnswer: 7, missingNumPlace: 0 },
          { question: "Chinese New Year is based on how many zodiac animals?", correctAnswer: 12, missingNumPlace: 1 },
          { question: "La Tomatina festival in Spain throws how many tons of tomatoes (approx.)?", correctAnswer: 120, missingNumPlace: 2 },
          { question: "Burning Man festival is held in which U.S. state? (digit of name length)", correctAnswer: 7, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.oktoberfest.de/en",
          "https://www.rio.com/rio-carnival",
          "https://www.britannica.com/topic/Diwali-Hindu-festival",
          "https://www.britannica.com/topic/Running-of-the-bulls",
          "https://www.britannica.com/topic/Chinese-New-Year",
          "https://www.latomatina.info/",
          "https://burningman.org/"
        ]
      },
  
      // --- Theme 46: Chess & Puzzles ---
      {
        id: 46,
        theme: "Chess & Puzzles",
        questions: [
          { question: "How many squares on a chessboard?", correctAnswer: 64, missingNumPlace: 1 },
          { question: "A Rubik’s Cube has how many smaller cubes?", correctAnswer: 26, missingNumPlace: 1 },
          { question: "Sudoku uses a grid of how many cells?", correctAnswer: 81, missingNumPlace: 1 },
          { question: "How many pawns are on a chessboard at the start?", correctAnswer: 16, missingNumPlace: 1 },
          { question: "Crossword puzzles became popular in which decade? (year digit)", correctAnswer: 1920, missingNumPlace: 2 },
          { question: "Go is played on a grid of how many intersections in its standard form?", correctAnswer: 361, missingNumPlace: 2 },
          { question: "How many knights are on a chessboard at the start?", correctAnswer: 4, missingNumPlace: 0 }
        ],
        sources: [
          "https://www.britannica.com/topic/chess",
          "https://www.britannica.com/topic/Rubiks-Cube",
          "https://www.britannica.com/topic/Sudoku",
          "https://www.britannica.com/topic/crossword-puzzle",
          "https://www.britannica.com/topic/Go-game"
        ]
      },
  
      // --- Theme 47: Space Exploration Modern ---
      {
        id: 47,
        theme: "Space Exploration Modern",
        questions: [
          { question: "SpaceX was founded in what year?", correctAnswer: 2002, missingNumPlace: 2 },
          { question: "The International Space Station launched in what year?", correctAnswer: 1998, missingNumPlace: 2 },
          { question: "The Mars Perseverance rover landed in what year?", correctAnswer: 2021, missingNumPlace: 2 },
          { question: "How many astronauts can the Crew Dragon carry?", correctAnswer: 7, missingNumPlace: 0 },
          { question: "The Artemis program aims to return humans to the Moon in what decade?", correctAnswer: 2020, missingNumPlace: 2 },
          { question: "Blue Origin was founded in what year?", correctAnswer: 2000, missingNumPlace: 2 },
          { question: "Voyager 1 was launched in what year?", correctAnswer: 1977, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.spacex.com/",
          "https://www.nasa.gov/mission_pages/station/main/index.html",
          "https://mars.nasa.gov/mars2020/",
          "https://www.spacex.com/vehicles/dragon/",
          "https://www.nasa.gov/artemisprogram",
          "https://www.blueorigin.com/about/",
          "https://voyager.jpl.nasa.gov/"
        ]
      },
  
      // --- Theme 48: Medicine Breakthroughs ---
      {
        id: 48,
        theme: "Medicine Breakthroughs",
        questions: [
          { question: "The first successful organ transplant was in what year?", correctAnswer: 1954, missingNumPlace: 2 },
          { question: "The polio vaccine was introduced in what year?", correctAnswer: 1955, missingNumPlace: 2 },
          { question: "How many chromosomes are in the human genome?", correctAnswer: 46, missingNumPlace: 1 },
          { question: "The first test-tube baby was born in what year?", correctAnswer: 1978, missingNumPlace: 2 },
          { question: "How many Nobel Prizes are awarded in Physiology or Medicine each year?", correctAnswer: 1, missingNumPlace: 0 },
          { question: "CRISPR gene editing breakthrough came in what year?", correctAnswer: 2012, missingNumPlace: 2 },
          { question: "The first antibiotic, penicillin, was discovered in what year?", correctAnswer: 1928, missingNumPlace: 2 }
        ],
        sources: [
          "https://www.britannica.com/biography/Joseph-Murray",
          "https://www.cdc.gov/polio/what-is-polio/polio-vaccine.html",
          "https://www.genome.gov/",
          "https://www.britannica.com/biography/Louise-Brown",
          "https://www.nobelprize.org/prizes/medicine/",
          "https://www.britannica.com/science/CRISPR-technology",
          "https://www.britannica.com/biography/Alexander-Fleming"
        ]
      },
  
      // --- Theme 49: Journalism & Media ---
      {
        id: 49,
        theme: "Journalism & Media",
        questions: [
          { question: "The first newspaper was published in what year?", correctAnswer: 1605, missingNumPlace: 2 },
          { question: "The New York Times was founded in what year?", correctAnswer: 1851, missingNumPlace: 2 },
          { question: "How many letters are in the word 'Press'?", correctAnswer: 5, missingNumPlace: 0 },
          { question: "The first radio broadcast occurred in what year?", correctAnswer: 1906, missingNumPlace: 2 },
          { question: "The BBC was founded in what year?", correctAnswer: 1922, missingNumPlace: 2 },
          { question: "CNN launched in what year?", correctAnswer: 1980, missingNumPlace: 2 },
          { question: "How many Pulitzer Prize categories are awarded (as of 2023)?", correctAnswer: 23, missingNumPlace: 1 }
        ],
        sources: [
          "https://www.britannica.com/topic/newspaper",
          "https://www.nytco.com/company/history-timeline/",
          "https://www.britannica.com/technology/radio",
          "https://www.bbc.com/aboutthebbc",
          "https://edition.cnn.com/",
          "https://www.pulitzer.org/prize-winners-by-year/2023"
        ]
      }
  
  
    ];
   
    
    


    return {
        questions: quizzes[quizDay % quizzes.length].questions,
        theme: quizzes[quizDay % quizzes.length].theme,
        sources: quizzes[quizDay % quizzes.length].sources
    };
}