/*
 * ------------------------------------------------------------------
 *  PORTFOLIO PROJECT DATA — the single place to manage your projects
 * ------------------------------------------------------------------
 *  The home page grid, the category filters and every project detail
 *  page (project.html?id=...) are generated from this list.
 *
 *  To add a project:
 *    1. Upload the published Storyline/Rise output to /projects/<folder>/
 *    2. Add a 16:9 thumbnail to /assets/img/ (1280x720 .webp recommended,
 *       plus an optional 640x360 "-640.webp" version for faster cards)
 *    3. Copy one of the objects below, give it a unique "id", and edit it.
 *
 *  "demo" can be a relative path inside this repository (recommended, it
 *  keeps working if the site moves to a custom domain) or a full URL.
 *  Encode spaces as %20 and "&" as %26 in paths.
 *
 *  The order of this list is the order shown on the site.
 * ------------------------------------------------------------------
 */
window.PROJECTS = [
  {
    id: "food-allergen-caterers",
    title: "Food Allergen Awareness for Caterers & Private Chefs",
    category: "Compliance Training",
    industry: "Food & Beverage",
    audience: "Caterers, home caterers and private chefs",
    summary:
      "A six-module compliance course on allergen law, the 14 regulated allergens, labelling, best practice and enforcement for catering businesses.",
    thumb: "assets/img/food-allergen-caterers.webp",
    thumbSmall: "assets/img/food-allergen-caterers-640.webp",
    demo: "projects/project-6/Food%20Allergen%20for%20Caterers%20and%20Private%20Chefs1301/story.html",
    tools: ["Storyline 360"],
    features: ["6 modules", "Knowledge checks", "Pass/fail quiz"],
    stats: [
      { value: "6", label: "Modules" },
      { value: "14", label: "Allergens covered" }
    ],
    overview:
      "A structured compliance course that takes food businesses from their legal responsibilities through the 14 regulated allergens, labelling and allergen information, to best practice and how the law is enforced.",
    objectives: [
      "Explain a food business's responsibilities and define a food hazard",
      "Identify the 14 food allergens that must be declared",
      "Describe the allergen labelling required on prepacked food",
      "Provide correct allergen information for buffets, plated food and delivery",
      "Apply allergen requirements and best practice when planning a menu",
      "Explain how allergen law is enforced and the penalties for non-compliance"
    ],
    approach:
      "Content is chunked into six short modules with a course menu, so learners can move through it step by step. Questions are woven into each module, real news cases show what happens when allergen controls fail, and a practical task (completing a food allergen menu) connects the regulations to real catering decisions.",
    interactions: [
      "Course menu with module navigation",
      "Click-and-reveal content panels",
      "Multiple-choice and multiple-response questions",
      "Applied task: complete a food allergen menu",
      "Real-world case links",
      "Scored quiz with pass/fail results"
    ]
  },
  {
    id: "mental-health-101",
    title: "Mental Health 101",
    category: "Healthcare Training",
    industry: "Health & Wellbeing",
    audience: "Adult learners (general audience)",
    summary:
      "A six-module wellbeing course covering warning signs, stress, resilience, support networks and professional help.",
    thumb: "assets/img/mental-health-101.webp",
    thumbSmall: "assets/img/mental-health-101-640.webp",
    demo: "projects/project-4a/Mental%20Health1301/story.html",
    tools: ["Storyline 360"],
    features: ["6 modules", "Reflective activities", "Text entry"],
    stats: [
      { value: "6", label: "Modules" },
      { value: "36", label: "Slides" }
    ],
    overview:
      "An introductory mental health course built around six modules, each closing with a practical activity that turns the concepts into a personal plan the learner can actually use.",
    objectives: [
      "Define mental health and explain why it matters",
      "Recognise the signs and impact of mental health challenges",
      "Apply strategies for managing stress and building resilience",
      "Describe common conditions such as anxiety and depression, and challenge common myths",
      "Build a support network and communicate effectively in relationships",
      "Know when and how to seek professional help"
    ],
    approach:
      "A calm, consistent visual style and a clear course outline keep a sensitive topic approachable. Every module follows the same rhythm (concept, real-world impact, activity), so learners always know what comes next.",
    interactions: [
      "Course outline with module navigation",
      "Click-to-reveal tabs and icons",
      "Reflective text-entry activities",
      "\"Check Your Dashboard\" activity",
      "Myths vs. facts drag-and-drop",
      "Self-care, support network and therapy preparation plans"
    ]
  },
  {
    id: "dosco-painting",
    title: "From Prep to Finish: Painting a Room with the Dosco Product Range",
    category: "Corporate Training",
    industry: "Retail & Product",
    audience: "Product advisors and sales staff",
    summary:
      "Product training that walks through the painting process, the product range and customer scenarios.",
    thumb: "assets/img/dosco-painting.webp",
    thumbSmall: "assets/img/dosco-painting-640.webp",
    demo: "projects/project-8/Dosco_1105/story.html",
    tools: ["Storyline 360"],
    features: ["Product range", "Customer scenarios", "Audio"],
    stats: [
      { value: "3", label: "Parts" },
      { value: "30", label: "Slides" }
    ],
    overview:
      "A product knowledge course organised in three parts: the path to a perfect paint job, using the right products for each step, and applying that knowledge to real customer projects.",
    objectives: [
      "Describe the steps of preparing and painting a room",
      "Match each product category (rollers, tools, buckets, dust sheets, abrasives and accessories) to its use",
      "Recommend the right products for a customer's project"
    ],
    approach:
      "The course follows the real job from preparation to finish, so product knowledge is always taught in context. It ends with three customer scenarios in which the learner, as a product expert, chooses the right products for a customer's project.",
    interactions: [
      "Click-to-reveal product and process screens",
      "Tabbed content panels",
      "Three customer scenarios: select the correct products",
      "Animation and audio",
      "Summary and completion screen"
    ]
  },
  {
    id: "empathy-in-action",
    title: "Empathy in Action",
    category: "Scenario-Based Learning",
    industry: "Education",
    audience: "Classroom teachers (Grades 3–5)",
    summary:
      "A social-emotional learning approach to bullying prevention. Teachers practise noticing, responding and repairing harm.",
    thumb: "assets/img/empathy-in-action.webp",
    thumbSmall: "assets/img/empathy-in-action-640.webp",
    demo: "projects/project-1/Empathy%20in%20Action/story.html",
    tools: ["Storyline 360"],
    features: ["Decision scenarios", "Drag and drop", "Flip cards"],
    stats: [
      { value: "2", label: "Scenes" },
      { value: "11", label: "Slides" }
    ],
    overview:
      "A scenario-based course that puts teachers inside a realistic classroom incident and asks them to decide what to do: support the targeted student, coach the student who caused harm, and teach the class to be upstanders.",
    objectives: [
      "Notice unkind behaviour and explain what empathy looks like in the classroom",
      "Choose a support-first response for the student who was harmed",
      "Coach a student through repairing harm",
      "Apply the SEE → SAY → DO framework",
      "Recognise and encourage upstander moves"
    ],
    approach:
      "Learning happens through decisions rather than slides of information. Learners follow Sam and Ben's story and choose what the teacher should say. Each choice gets feedback that explains why one response helps more than another, so teachers rehearse the conversation before they need it.",
    interactions: [
      "\"What should the teacher do first?\" decision question",
      "Scenario questions with explanatory feedback (Check in with Sam, Private talk with Ben)",
      "Drag and drop: good vs. not-so-helpful repair statements",
      "SEE → SAY → DO flip cards",
      "Click-to-reveal key terms"
    ]
  },
  {
    id: "mi-cocina-salsas",
    title: "Mi Cocina: Salsas & Dressings",
    category: "Corporate Training",
    industry: "Restaurant & Hospitality",
    audience: "Restaurant team members",
    summary:
      "Menu knowledge training on 7 salsas and 8 dressings, finished with a set of gamified recall challenges.",
    thumb: "assets/img/mi-cocina-salsas.webp",
    thumbSmall: "assets/img/mi-cocina-salsas-640.webp",
    demo: "projects/project-9/Mi%20Cocina%20Salsas%20%26%20Dressing/story.html",
    tools: ["Storyline 360"],
    features: ["Drag and drop", "Matching", "Heat-O-Meter"],
    stats: [
      { value: "15", label: "Recipes" },
      { value: "28", label: "Slides" }
    ],
    overview:
      "A bright, brand-aligned course that helps restaurant teams learn every salsa and dressing on the menu, then checks recall with a series of short, game-like challenges.",
    objectives: [
      "Identify the salsas and dressings on the menu",
      "Describe each recipe's key ingredients and flavor profile",
      "Rank salsas by heat level, from mild to very hot",
      "Match each salsa and dressing name to its picture"
    ],
    approach:
      "One recipe per screen, with its key ingredients, keeps the content scannable. The final quiz uses four different drag-and-drop activities, so the knowledge check feels like a game rather than a test.",
    interactions: [
      "Click-to-explore recipe cards with key ingredients",
      "Salsa Name Match-up",
      "Heat-O-Meter Challenge",
      "Drag-and-drop sorting",
      "Dressing Name Match-up"
    ]
  },
  {
    id: "creating-a-new-entity",
    title: "Creating a New Entity",
    category: "Software Training",
    industry: "Technology",
    audience: "Platform administrators",
    summary:
      "A 14-step software simulation for setting up a new organisation entity in a cloud platform: sign-in, domains, users and admin roles.",
    thumb: "assets/img/creating-a-new-entity.webp",
    thumbSmall: "assets/img/creating-a-new-entity-640.webp",
    demo: "projects/project2/Creating%20a%20New%20Entity_Web/story.html",
    tools: ["Storyline 360"],
    features: ["14-step simulation", "Video walkthroughs", "Accuracy score"],
    stats: [
      { value: "14", label: "Steps" },
      { value: "25", label: "Slides" }
    ],
    overview:
      "An interactive software simulation in which learners perform the real setup task in a replica of the interface, from the welcome email to assigning admin roles.",
    objectives: [
      "Sign in to the platform using single sign-on",
      "Open entity management and add and verify a domain",
      "Invite users to the entity",
      "Assign members to admin roles"
    ],
    approach:
      "Each step is a hands-on 'try it' screen with a progress indicator (Step X of 14). Steps that are hard to simulate, such as filling in forms or bulk uploads, are shown as short video walkthroughs. Learners finish with an accuracy summary and a recap of all the steps.",
    interactions: [
      "Guided 14-step click-through simulation",
      "Short video walkthroughs for supporting tasks",
      "Accurate-click and misclick tracking with variables",
      "Performance summary, step recap and retry"
    ]
  },
  {
    id: "protect-the-city",
    title: "Protect the City",
    category: "Gamified Learning",
    industry: "Language Learning",
    audience: "English language learners",
    summary:
      "An arcade-style English grammar game: move and shoot the target with the correct preposition before time runs out.",
    thumb: "assets/img/protect-the-city.webp",
    thumbSmall: "assets/img/protect-the-city-640.webp",
    demo: "projects/project-5/Protect%20the%20City%20game_0209/story.html",
    tools: ["Storyline 360"],
    features: ["Shooter game", "Timers", "Keyboard & touch"],
    stats: [
      { value: "50", label: "Questions" },
      { value: "5 min", label: "Game round" }
    ],
    overview:
      "A custom-built arcade game in Storyline. As an officer-in-training, the learner moves a gun across the screen and shoots the target that shows the correct preposition to complete each sentence.",
    objectives: [
      "Choose the correct preposition to complete a sentence",
      "Build speed and accuracy with English prepositions"
    ],
    approach:
      "The game is built with variables, triggers and state changes rather than standard quiz templates. Each question has a 15-second limit inside a 5-minute round, which creates urgency, and learners can replay to improve their score. Separate instructions cover keyboard and mobile touch controls.",
    interactions: [
      "Custom shooter game loop built with triggers and variables",
      "15-second question timer and 5-minute game clock",
      "Keyboard controls (arrow keys + Space/Enter) and touch controls",
      "Correct / incorrect feedback and sound",
      "Score out of 50 with replay"
    ]
  },
  {
    id: "millionaire-quiz-game",
    title: "Who Wants to Be a Millionaire",
    category: "Gamified Learning",
    industry: "Cybersecurity",
    audience: "Learners reviewing cybersecurity fundamentals",
    summary:
      "A 15-question cybersecurity game-show quiz with a money ladder, three lifelines and answer explanations.",
    thumb: "assets/img/millionaire-quiz-game.webp",
    thumbSmall: "assets/img/millionaire-quiz-game-640.webp",
    demo: "projects/project-7/Who%20Wants%20to%20Be%20a%20Millionaire/story.html",
    tools: ["Storyline 360"],
    features: ["15 questions", "Lifelines", "Money ladder"],
    stats: [
      { value: "15", label: "Questions" },
      { value: "3", label: "Lifelines" }
    ],
    overview:
      "A game-show style quiz on cybersecurity and information protection concepts. Learners climb a money ladder from $100 to $1,000,000 by answering 15 multiple-choice questions.",
    objectives: [
      "Review key cybersecurity and protection concepts",
      "Understand why each answer is right through explanations"
    ],
    approach:
      "The familiar format turns a knowledge review into a challenge. Lifelines and safe-haven levels add strategy, an \"Are you sure?\" confirmation adds tension, and every answer is followed by an explanation, so learners learn from mistakes as well as successes.",
    interactions: [
      "15-question money ladder with safe-haven levels",
      "Three lifelines: 50/50, AI suggestion and hint",
      "Answer confirmation and explanatory feedback",
      "Score tracking with variables and results screen"
    ]
  },
  {
    id: "bar-drinks-knowledge",
    title: "Bar Drinks Knowledge",
    category: "Interactive Learning",
    industry: "Hospitality",
    audience: "Bar and front-of-house staff",
    summary:
      "A playful drink-building simulation: use sliders to choose the right ingredients, amounts, garnish and glassware.",
    thumb: "assets/img/bar-drinks-knowledge.webp",
    thumbSmall: "assets/img/bar-drinks-knowledge-640.webp",
    demo: "projects/project-3/BAR%20DRINKS%20KNOWLEDGE/story.html",
    tools: ["Storyline 360"],
    features: ["Slider simulation", "Name entry", "Sound toggle"],
    stats: [
      { value: "9", label: "Slides" },
      { value: "100%", label: "Correct to pass" }
    ],
    overview:
      "A short, highly visual course in which bar staff build a drink (a Cantarito) by choosing its ingredients, amounts, garnish and glassware.",
    objectives: [
      "Recall the correct ingredients and amounts for the drink",
      "Choose the correct garnish and glassware"
    ],
    approach:
      "Instead of reading a recipe, learners make the drink. Sliders change the ingredients, amounts, garnish and glassware, and every element must be correct to pass, with instant correct or incorrect feedback. Learners enter their name at the start, so the experience feels personal.",
    interactions: [
      "Slider-driven drink-building simulation",
      "Correct / incorrect feedback with retry",
      "Name entry for personalisation",
      "Sound on/off toggle",
      "Animated transitions"
    ]
  }
];
