export const destinationsData = [
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    description: "The cultural heart of Japan, Kyoto is famous for its thousands of classical Buddhist temples, gardens, imperial palaces, Shinto shrines, and traditional wooden houses.",
    specialty: "Zen gardens, Geisha heritage, Matcha tea ceremonies, and spectacular cherry blossoms (Sakura) or autumn leaves (Momiji).",
    packages: [
      {
        title: "Zen & Wellness Retreat",
        duration: "7 Days",
        price: "$1,800",
        type: "Wellness",
        description: "Rejuvenate with daily temple meditations, relaxing onsens (hot springs), forest bathing, and wholesome Buddhist vegetarian meals."
      },
      {
        title: "Cultural Heritage Immersion",
        duration: "5 Days",
        price: "$1,250",
        type: "Culture",
        description: "Explore Kyoto's UNESCO World Heritage sites, participate in a private tea ceremony, and take a guided walk through Gion's historic streets."
      }
    ],
    places: [
      {
        name: "Fushimi Inari-taisha",
        tag: "Shrine & Hiking",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80",
        desc: "Walk through the mesmerizing path of over 10,000 vibrant vermilion torii gates winding up Mount Inari."
      },
      {
        name: "Arashiyama Bamboo Grove",
        tag: "Nature",
        image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=400&q=80",
        desc: "Stroll along towering green bamboo stalks swaying gently in the breeze, creating an otherworldly natural canopy."
      },
      {
        name: "Kinkaku-ji (Golden Pavilion)",
        tag: "Temple",
        image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=400&q=80",
        desc: "A breathtaking Zen Buddhist temple whose top two floors are completely covered in brilliant gold leaf, overlooking a serene mirror pond."
      }
    ],
    restaurants: [
      {
        name: "Gion Karyo",
        type: "Traditional Kaiseki",
        cuisine: "Multi-course Japanese",
        priceRange: "$$$$",
        special: "Seasonal multi-course dining",
        desc: "Dine on exquisitely plated, seasonal dishes in a restored historic townhouse in the heart of the Gion district."
      },
      {
        name: "Nishiki Market Stalls",
        type: "Street Food",
        cuisine: "Japanese Local Snacks",
        priceRange: "$",
        special: "Matcha ice cream, Takoyaki, Yakitori",
        desc: "Known as 'Kyoto's Kitchen', this narrow five-block shopping street is packed with over a hundred lively food stalls."
      },
      {
        name: "Shigetsu",
        type: "Buddhist Vegetarian (Shojin Ryori)",
        cuisine: "Plant-based Kaiseki",
        priceRange: "$$$",
        special: "Tofu skin, seasonal vegetables",
        desc: "Located inside the gorgeous Tenryu-ji Temple gardens, offering delicate plant-based dishes while looking out onto landscaped forests."
      }
    ]
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    description: "One of the most famous Cycladic islands, Santorini is renowned for its dramatic views, white-washed villages clinging to volcanic cliffs, and legendary sunsets.",
    specialty: "Stunning volcanic beaches, blue-domed churches, Assyrtiko wine tasting, and breathtaking Caldera panoramas.",
    packages: [
      {
        title: "Aegean Romantic Getaway",
        duration: "4 Days",
        price: "$1,400",
        type: "Leisure",
        description: "Perfect for couples. Includes a private sunset catamaran cruise with dinner, wine tours, and luxury cliffside lodging in Oia."
      },
      {
        title: "Cycladic Caldera Adventure",
        duration: "6 Days",
        price: "$1,100",
        type: "Adventure",
        description: "Hike the scenic trail from Fira to Oia, boat to the active volcano hot springs, and go sea kayaking at the Red Beach."
      }
    ],
    places: [
      {
        name: "Oia Cliffside Village",
        tag: "Scenic Village",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80",
        desc: "The quintessential Santorinian village, famous for its labyrinth of white alleys, infinity pools, and iconic sunset gathering spot."
      },
      {
        name: "Red Beach (Kokkini Paralia)",
        tag: "Volcanic Beach",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=400&q=80",
        desc: "A stunning beach framed by sheer red volcanic cliffs and dark turquoise waters, accessible by boat or a short rugged hike."
      },
      {
        name: "Akrotiri Archaeological Site",
        tag: "History",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=400&q=80",
        desc: "Often called the 'Aegean Pompeii', this ancient Minoan Bronze Age city was preserved in volcanic ash around 1450 BC."
      }
    ],
    restaurants: [
      {
        name: "Ammoudi Fish Tavern",
        type: "Seafood Tavern",
        cuisine: "Greek Seafood",
        priceRange: "$$$",
        special: "Grilled octopus, fresh sea bream",
        desc: "Eat fresh, ocean-caught fish directly at the water's edge in the picturesque bay below Oia village."
      },
      {
        name: "Metaxi Mas",
        type: "Traditional Tavern",
        cuisine: "Cretan & Santorinian",
        priceRange: "$$",
        special: "Pork tenderloin with sun-dried tomatoes, baked feta",
        desc: "Tucked away in the hillside village of Exo Gonia, this local secret serves hearty, farm-to-table Greek dishes and raki."
      },
      {
        name: "Santo Wines Restaurant",
        type: "Wine Bar & Dining",
        cuisine: "Modern Mediterranean",
        priceRange: "$$$$",
        special: "Wine tasting flight & sunset platter",
        desc: "Perched high on the caldera edge, offering panoramic sunset views along with local wines and modern Greek gastronomy."
      }
    ]
  },
  {
    id: "queenstown",
    name: "Queenstown",
    country: "New Zealand",
    image: "https://images.unsplash.com/photo-1589871181057-a77a0c550d7b?auto=format&fit=crop&w=800&q=80",
    description: "Nestled on the shores of Lake Wakatipu against the dramatic Southern Alps, Queenstown is the adventure capital of the southern hemisphere.",
    specialty: "Adrenaline sports (bungy jumping, jet boating, skydiving), world-class ski resorts, and pristine alpine wilderness.",
    packages: [
      {
        title: "Ultimate Thrill Seeker",
        duration: "5 Days",
        price: "$1,550",
        type: "Adventure",
        description: "Bungy jump from Kawarau Bridge, jet boat through narrow canyons, skydive from 15,000 feet, and speed down the Skyline Luge."
      },
      {
        title: "Alpine Scenic Escape",
        duration: "6 Days",
        price: "$1,900",
        type: "Sightseeing",
        description: "Includes a helicopter flight onto a glacier, a luxury cruise of Milford Sound, and private wine tastings in the Gibbston Valley."
      }
    ],
    places: [
      {
        name: "Milford Sound Fiord",
        tag: "Natural Wonder",
        image: "https://images.unsplash.com/photo-1507699622108-4bc3aac6c5a0?auto=format&fit=crop&w=400&q=80",
        desc: "A jaw-dropping fiord lined with near-vertical cliffs, cascading waterfalls like Stirling Falls, and swimming dolphins."
      },
      {
        name: "Skyline Gondola & Luge",
        tag: "Action & Views",
        image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=400&q=80",
        desc: "Ride the steepest gondola in the Southern Hemisphere to Bob's Peak, then race down winding concrete gravity-luge tracks."
      },
      {
        name: "Lake Wakatipu",
        tag: "Lake & Recreation",
        image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80",
        desc: "An scenic, lightning-bolt-shaped glacial lake surrounded by snow-capped peaks, offering scenic steamship cruises and pebble beaches."
      }
    ],
    restaurants: [
      {
        name: "Fergburger",
        type: "Gourmet Fast Food",
        cuisine: "Creative Burgers",
        priceRange: "$$",
        special: "The Fergburger (Prime NZ Beef), Sweet Bambi (Venison)",
        desc: "The world-famous burger joint that operates almost 21 hours a day, constantly drawing long lines of hungry travelers."
      },
      {
        name: "Botswana Butchery",
        type: "Fine Dining",
        cuisine: "Premium Steaks & Game",
        priceRange: "$$$$",
        special: "Dry-aged rib eye, New Zealand lamb rack",
        desc: "Lakeside dining with roaring log fires, plush seating, and an extraordinary menu showcasing local meats and seafood."
      },
      {
        name: "Bespoke Kitchen",
        type: "Organic Cafe",
        cuisine: "Healthy / Vegan Options",
        priceRange: "$$",
        special: "Chai spiced pancakes, Keto raw treats",
        desc: "Awarded NZ Cafe of the Year, serving wholesome, beautifully plated breakfast food overlooking the alpine forests."
      }
    ]
  },
  {
    id: "cairo",
    name: "Cairo",
    country: "Egypt",
    image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80",
    description: "Set on the legendary Nile River, Cairo is an ancient metropolis where thousands of years of human history sit right alongside a bustling modern sprawl.",
    specialty: "Pharaonic monuments, ancient mosques, chaotic but charming spice souks, and historic Nile Felucca sailing.",
    packages: [
      {
        title: "Pharaohs & Pyramids Explorer",
        duration: "5 Days",
        price: "$950",
        type: "History",
        description: "Full private Egyptologist guides for the Giza Pyramids, Sphinx, Saqqara step pyramid, and the grand museum treasures."
      },
      {
        title: "Nile Cruise & Desert Trek",
        duration: "8 Days",
        price: "$1,600",
        type: "Adventure",
        description: "Combine a luxurious 3-night cruise from Luxor to Aswan with a sand dune 4x4 safari and overnight Bedouin desert camp."
      }
    ],
    places: [
      {
        name: "The Great Pyramids of Giza",
        tag: "Ancient Wonder",
        image: "https://images.unsplash.com/photo-1503177119275-0aa32b31d468?auto=format&fit=crop&w=400&q=80",
        desc: "The only surviving wonder of the ancient world, featuring the massive Great Pyramid of Khufu and the enigmatic Sphinx."
      },
      {
        name: "Khan el-Khalili Bazaar",
        tag: "Shopping Market",
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=400&q=80",
        desc: "A massive, colorful historic souk in Islamic Cairo, loaded with exotic spices, gold jewelry, brass lanterns, and coffee houses."
      },
      {
        name: "Grand Egyptian Museum",
        tag: "Museum",
        image: "https://images.unsplash.com/photo-1568782517100-09bf22d88c2d?auto=format&fit=crop&w=400&q=80",
        desc: "A brand-new state-of-the-art museum complex housing the entire, complete collection of King Tutankhamun's gold treasures."
      }
    ],
    restaurants: [
      {
        name: "Abou El Sid",
        type: "Opulent Traditional Salon",
        cuisine: "Classic Egyptian",
        priceRange: "$$$",
        special: "Molokheya with chicken, stuffed pigeon, Mumbar",
        desc: "Step back into 1940s Cairo inside this lavishly decorated restaurant, offering rich and authentic Egyptian cooking."
      },
      {
        name: "Zooba",
        type: "Modern Street Food",
        cuisine: "Egyptian Street Eat",
        priceRange: "$",
        special: "Koshari, Spicy Taameya (Falafel), Hawawshi",
        desc: "A vibrant, colorful global-favorite cafe that elevates traditional Egyptian street food with fresh, high-quality ingredients."
      },
      {
        name: "Koshary Abou Tarek",
        type: "Legendary Institution",
        cuisine: "Egyptian Koshary",
        priceRange: "$",
        special: "Signature Koshary bowl with fried onions",
        desc: "A world-famous five-story diner completely dedicated to serving Egypt's national dish—a mix of lentils, rice, pasta, chickpeas, garlic vinegar, and spicy tomato sauce."
      }
    ]
  }
];

export const initialGroupsData = [
  {
    id: "group-kyoto-zen",
    destination: "kyoto",
    destinationName: "Kyoto, Japan",
    title: "Zen Seekers & Temple Explorers",
    host: "Aiko Tanaka",
    hostAvatar: "🌸",
    membersCount: 4,
    maxMembers: 8,
    members: [
      { name: "Aiko Tanaka", avatar: "🌸", role: "Host" },
      { name: "John Doe", avatar: "🗺️", role: "Member" },
      { name: "Sarah Jenkins", avatar: "📷", role: "Member" },
      { name: "Lucas Vance", avatar: "🎒", role: "Member" }
    ],
    dates: "Oct 12 - Oct 20, 2026",
    budget: "$1,500 - $2,000",
    style: "Culture",
    description: "Looking for fellow calm travelers to explore Kyoto's hidden temples, attend morning meditations at Zen temples, and try Shojin Ryori vegetarian cooking. Respectful, slow-paced travel only!",
    chatHistory: [
      { sender: "Aiko Tanaka", avatar: "🌸", text: "Welcome everyone! I was thinking of booking a tea ceremony experience near Gion on Oct 14th. What do you think?", time: "2 hours ago" },
      { sender: "Sarah Jenkins", avatar: "📷", text: "Count me in! I want to take photos of the traditional machiya houses there too.", time: "1 hour ago" },
      { sender: "John Doe", avatar: "🗺️", text: "Sounds perfect. Are we also planning to hike Fushimi Inari early in the morning to beat the crowds?", time: "45 mins ago" },
      { sender: "Aiko Tanaka", avatar: "🌸", text: "Yes! 6:30 AM is ideal. Let's make that our day 2 plan.", time: "30 mins ago" }
    ],
    responses: [
      {
        keywords: ["tea", "ceremony", "booking"],
        sender: "Aiko Tanaka",
        avatar: "🌸",
        text: "I'll handle the booking for the tea ceremony at Ju-an tea house! It costs around 3000 yen per person."
      },
      {
        keywords: ["hi", "hello", "join", "excited"],
        sender: "Sarah Jenkins",
        avatar: "📷",
        text: "Hey! Thrilled to have you join our group! What dates are you landing?"
      },
      {
        keywords: ["food", "eat", "restaurant", "lunch", "dinner"],
        sender: "Lucas Vance",
        avatar: "🎒",
        text: "I really want to try Nishiki market! We should spend a full afternoon eating street food there."
      },
      {
        keywords: ["hike", "morning", "walk", "mountain"],
        sender: "John Doe",
        avatar: "🗺️",
        text: "I read that climbing all the way to the top of Fushimi Inari takes about 2-3 hours. We should wear good shoes!"
      },
      {
        default: [
          { sender: "Aiko Tanaka", avatar: "🌸", text: "That sounds like a great addition to the itinerary. Let's write it down!" },
          { sender: "Lucas Vance", avatar: "🎒", text: "Totally agree, Kyoto is going to be unforgettable." },
          { sender: "John Doe", avatar: "🗺️", text: "By the way, are we staying in a traditional Ryokan or a modern hotel?" }
        ]
      }
    ]
  },
  {
    id: "group-santorini-sunset",
    destination: "santorini",
    destinationName: "Santorini, Greece",
    title: "Sunsets & Sea Kayaking in the Aegean",
    host: "Dimitris P.",
    hostAvatar: "⚓",
    membersCount: 3,
    maxMembers: 6,
    members: [
      { name: "Dimitris P.", avatar: "⚓", role: "Host" },
      { name: "Elena Rostova", avatar: "🍷", role: "Member" },
      { name: "Marcus Webb", avatar: "🏄", role: "Member" }
    ],
    dates: "Sep 05 - Sep 11, 2026",
    budget: "$2,000 - $2,500",
    style: "Adventure",
    description: "Active trip exploring the caldera! Plan: Hike the Fira-Oia trail, take a catamaran cruise, rent quad bikes to explore Akrotiri, and eat lots of fresh fish at Ammoudi Bay. High energy, beach lover vibes!",
    chatHistory: [
      { sender: "Dimitris P.", avatar: "⚓", text: "Kalimera! The catamaran cruise usually books out early for September. Should I grab tickets for our group?", time: "1 day ago" },
      { sender: "Elena Rostova", avatar: "🍷", text: "Yes please! The sunset one that includes BBQ is amazing.", time: "18 hours ago" },
      { sender: "Marcus Webb", avatar: "🏄", text: "Absolutely, I'm ready to dive into the thermal hot springs!", time: "12 hours ago" }
    ],
    responses: [
      {
        keywords: ["cruise", "tickets", "boat", "catamaran"],
        sender: "Dimitris P.",
        avatar: "⚓",
        text: "Catamaran booked! We will set sail on September 7th at 2:30 PM. Get ready for spectacular cliffside photos!"
      },
      {
        keywords: ["hi", "hello", "join", "excited"],
        sender: "Elena Rostova",
        avatar: "🍷",
        text: "Welcome to the squad! We're planning to taste local Assyrtiko white wines at Santo Winery. Hope you enjoy wine!"
      },
      {
        keywords: ["food", "eat", "restaurant", "seafood", "fish"],
        sender: "Dimitris P.",
        avatar: "⚓",
        text: "Ammoudi bay has the best fresh grilled octopus in Greece! I know the owner of one of the taverns, we'll get a great table."
      },
      {
        keywords: ["hike", "walk", "trail"],
        sender: "Marcus Webb",
        avatar: "🏄",
        text: "The 10km caldera hike from Fira to Oia is breathtaking but gets really hot. We should start at 8:00 AM."
      },
      {
        default: [
          { sender: "Dimitris P.", avatar: "⚓", text: "Awesome! Let me update the group's agenda." },
          { sender: "Marcus Webb", avatar: "🏄", text: "This is going to be legendary. Can't wait!" },
          { sender: "Elena Rostova", avatar: "🍷", text: "Should we rent ATVs or scooters to get around the island?" }
        ]
      }
    ]
  },
  {
    id: "group-queenstown-thrill",
    destination: "queenstown",
    destinationName: "Queenstown, New Zealand",
    title: "Adrenaline Junkies Down Under",
    host: "Jax Cooper",
    hostAvatar: "🏂",
    membersCount: 5,
    maxMembers: 10,
    members: [
      { name: "Jax Cooper", avatar: "🏂", role: "Host" },
      { name: "Zoe Miller", avatar: "🛹", role: "Member" },
      { name: "Brian Chang", avatar: "📸", role: "Member" },
      { name: "Emma Watson", avatar: "🪂", role: "Member" },
      { name: "Chloe Smith", avatar: "🏃‍♀️", role: "Member" }
    ],
    dates: "Jul 18 - Jul 25, 2026",
    budget: "$1,800 - $2,500",
    style: "Adventure",
    description: "Skiing, snowboarding, bungee jumping, and heli-hiking. We are going during the Southern Hemisphere winter! Looking for adrenaline junkies who want to push their limits and enjoy cozy pub fires at night.",
    chatHistory: [
      { sender: "Jax Cooper", avatar: "🏂", text: "Hey team! Coronet Peak got 20cm of fresh snow overnight! The ski conditions are going to be insane.", time: "3 hours ago" },
      { sender: "Zoe Miller", avatar: "🛹", text: "Oh my god yes! I'm bringing my custom board. Are we hitting Cardrona ski resort too?", time: "2 hours ago" },
      { sender: "Brian Chang", avatar: "📸", text: "I have my GoPro ready. Let's film the Nevis Bungy jumps. Who's brave enough to jump with me?", time: "1 hour ago" },
      { sender: "Emma Watson", avatar: "🪂", text: "Nevis is 134 meters right?! I'm terrified but I'll do it!", time: "45 mins ago" }
    ],
    responses: [
      {
        keywords: ["bungy", "jump", "nevis", "adrenaline"],
        sender: "Jax Cooper",
        avatar: "🏂",
        text: "The Nevis Bungy is crazy! Let's book the tandem or individual jumps for Day 3. It's an absolute must!"
      },
      {
        keywords: ["hi", "hello", "join", "excited"],
        sender: "Zoe Miller",
        avatar: "🛹",
        text: "Welcome boarder/skier! Have you got your lift passes yet? Let's sort them out together."
      },
      {
        keywords: ["food", "eat", "burger", "fergburger"],
        sender: "Brian Chang",
        avatar: "📸",
        text: "Fergburger is iconic, but the queue is always 1 hour. Pro-tip: we can call in our order in advance to skip the queue!"
      },
      {
        keywords: ["snow", "ski", "board", "slope"],
        sender: "Emma Watson",
        avatar: "🪂",
        text: "I'm renting my ski gear from Quest Queenstown, they have great rates. Highly recommend reserving now."
      },
      {
        default: [
          { sender: "Jax Cooper", avatar: "🏂", text: "Let's shred some powder and have a beer at the Cardrona lounge!" },
          { sender: "Brian Chang", avatar: "📸", text: "Sweet. Let's make sure our dates are all aligned." },
          { sender: "Emma Watson", avatar: "🪂", text: "Is anyone up for night-skiing at Coronet Peak? They have floodlights on Wednesdays and Fridays." }
        ]
      }
    ]
  },
  {
    id: "group-cairo-pharaohs",
    destination: "cairo",
    destinationName: "Cairo, Egypt",
    title: "Pharaohs, Tombs, and Bazaar Bargains",
    host: "Youssef Aly",
    hostAvatar: "🐫",
    membersCount: 2,
    maxMembers: 5,
    members: [
      { name: "Youssef Aly", avatar: "🐫", role: "Host" },
      { name: "Amélie Dubois", avatar: "🏺", role: "Member" }
    ],
    dates: "Nov 02 - Nov 09, 2026",
    budget: "$800 - $1,200",
    style: "Culture",
    description: "Hi! I live in Cairo and want to show travellers the authentic side of the city. We will explore the Pyramids, visit the newly opened Grand Egyptian Museum, bargain at Khan el-Khalili, and eat koshary like a local.",
    chatHistory: [
      { sender: "Youssef Aly", avatar: "🐫", text: "Welcome Amélie! Cairo is wonderful in November, the weather is cool and breezy.", time: "2 days ago" },
      { sender: "Amélie Dubois", avatar: "🏺", text: "Thank you Youssef! I am so excited to see the Tutankhamun collection at the new museum. Is it fully open now?", time: "1 day ago" },
      { sender: "Youssef Aly", avatar: "🐫", text: "Yes, the GEM is spectacular. I can guide us through it, and we can hire an Egyptologist friend of mine for the Giza pyramids.", time: "20 hours ago" }
    ],
    responses: [
      {
        keywords: ["museum", "gem", "tutankhamun"],
        sender: "Youssef Aly",
        avatar: "🐫",
        text: "The Grand Egyptian Museum is huge! We need at least 4-5 hours to explore the primary galleries and King Tut's hall."
      },
      {
        keywords: ["hi", "hello", "join", "excited"],
        sender: "Amélie Dubois",
        avatar: "🏺",
        text: "Hello! So happy you joined. November is perfect since it isn't scorching hot. Where are you flying from?"
      },
      {
        keywords: ["food", "koshary", "eat", "restaurant"],
        sender: "Youssef Aly",
        avatar: "🐫",
        text: "We must go to Koshary Abou Tarek. It is a legendary multi-story restaurant. Best koshary in Egypt, guaranteed!"
      },
      {
        keywords: ["pyramids", "camel", "giza", "sphinx"],
        sender: "Youssef Aly",
        avatar: "🐫",
        text: "For Giza, we will ride horses or camels at sunrise. It is much better and cleaner than hiring from random sellers near the pyramids gates."
      },
      {
        default: [
          { sender: "Youssef Aly", avatar: "🐫", text: "I can show you some beautiful hidden rooftop views of Islamic Cairo at sunset." },
          { sender: "Amélie Dubois", avatar: "🏺", text: "I can't wait! I'm bringing extra space in my suitcase for lamps and spices from the bazaar." },
          { sender: "Youssef Aly", avatar: "🐫", text: "Excellent. Don't buy anything in Khan el-Khalili before I help you negotiate, they tend to double the prices for tourists!" }
        ]
      }
    ]
  }
];
