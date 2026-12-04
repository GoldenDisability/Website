/**
 * The services. Names, order and one-line descriptions carry over from
 * the current site, rewritten in plain English (README › Content fundamentals).
 *
 * NDIS categories describe the public NDIS budget structure. Golden Disability
 * should confirm each one against its registration before launch.
 * TODO(content): confirm each service's NDIS support category and registration.
 */

export type IconName =
  | "hand-heart"
  | "house"
  | "users"
  | "sparkles"
  | "graduation-cap"
  | "car"
  | "palette"
  | "building"
  | "heart"
  | "compass";

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string; // everyday name, used in headings and nav
  officialName: string; // NDIS support name, shown in a chip on the service page
  icon: IconName;
  tagline: string; // bento / mega menu one-liner
  metaDescription: string;
  budget: "Core Supports" | "Capacity Building Supports";
  category: string; // NDIS support category (budget line)
  heroPhrase: string; // the italic golden phrase in the h1, ends the headline
  heroLead: string;
  heroPhoto: string; // shot description for the placeholder
  dayIntro: string;
  dayExamples: string[];
  dayPhoto: string;
  whoIntro: string;
  whoList: string[];
  fundingNotes: string[];
  faqs: Faq[];
  storyContext: string; // what kind of testimonial belongs here
  related: string[];
};

export const services: Service[] = [
  {
    slug: "supported-independent-living",
    name: "Supported independent living",
    officialName: "Supported Independent Living (SIL)",
    icon: "building",
    tagline: "Support in a shared home, so you can live independently, your way.",
    metaDescription:
      "NDIS Supported Independent Living (SIL) in Melbourne: help with daily life in a shared home, from a small, consistent team. Call 1800 781 087.",
    budget: "Core Supports",
    category: "Supported Independent Living",
    heroPhrase: "home of your own",
    heroLead:
      "Help with daily life in a shared home, so you can live as independently as you want to, with people you choose and a team you know.",
    heroPhoto: "Housemates and a support worker sharing a relaxed evening meal at home",
    dayIntro:
      "Supported Independent Living (SIL) is help with everyday tasks in a home you share with others. The support is built around you and your housemates, so the house feels like a home, not a service.",
    dayExamples: [
      "Help with personal care and getting ready each day",
      "Planning, shopping for and cooking meals, together or with support",
      "Keeping the home clean, tidy and comfortable",
      "Support to take medication and get to health appointments",
      "Building skills so you can do more for yourself over time",
      "Overnight support if your plan includes it, so help is there when you need it",
    ],
    dayPhoto: "Housemates and a support worker preparing dinner in a shared kitchen",
    whoIntro:
      "SIL is for NDIS participants who need regular help at home and whose plan includes Supported Independent Living funding. It suits people who want to live in a shared home, away from the family home, with the right level of support.",
    whoList: [
      "Your NDIS plan includes Supported Independent Living funding",
      "You need help with daily tasks at home, some or most of the day",
      "You would like to live with others, in a home that suits you",
      "You and your family want a clear, consistent support team",
    ],
    fundingNotes: [
      "SIL is covered by the Core Supports part of your plan. It covers the support you receive at home. Rent and groceries are separate.",
      "Whether you are funded for SIL is decided by the NDIA. We can talk you through what to ask for and what evidence helps.",
      "Everything is agreed in a written service agreement, including the roster, costs and how to make changes.",
    ],
    faqs: [
      {
        q: "Do you pay for my housing?",
        a: "No. SIL funding pays for the support you get at home. Rent and household costs are separate, and some people also have funding for specialist housing. We can explain how these fit together.",
      },
      {
        q: "Is a place available?",
        a: "Availability changes. Call us on 1800 781 087 or send an enquiry and we will tell you honestly what we can offer and when.",
      },
      {
        q: "Can I choose who I live with?",
        a: "Your say matters. We talk with you and your family about who you would live with and what suits your lifestyle before anything is agreed.",
      },
      {
        q: "Can I get SIL if it is not in my plan?",
        a: "SIL has to be in your NDIS plan. If it is not, we can help you work out what to discuss at your plan review.",
      },
    ],
    storyContext: "A participant or family member describing the move into a shared home",
    related: ["daily-tasks-in-shared-living", "personal-care-and-daily-living", "daily-living-and-life-skills"],
  },
  {
    slug: "daily-tasks-in-shared-living",
    name: "Daily tasks in shared living",
    officialName: "Assistance with daily life tasks in a group or shared living arrangement",
    icon: "heart",
    tagline: "Everyday help in a shared home, shaped around you and your housemates.",
    metaDescription:
      "NDIS daily tasks in shared living in Melbourne: help with cooking, cleaning, personal care and routines in a group home. Call 1800 781 087.",
    budget: "Core Supports",
    category: "Assistance with Daily Life",
    heroPhrase: "at home together",
    heroLead:
      "Everyday help in a shared home, so the house runs smoothly and everyone gets the support that suits them.",
    heroPhoto: "Support worker and two housemates chatting while setting the table",
    dayIntro:
      "When you share a home, daily life has more moving parts. We help with the everyday tasks, at a pace and in a way that works for you and the people you live with.",
    dayExamples: [
      "Help with personal care and routines, morning and evening",
      "Cooking and sharing meals, with everyone's tastes in mind",
      "Laundry, cleaning and keeping shared spaces comfortable",
      "Reminders and support with medication, as set out in your plan",
      "Getting to appointments, shops and activities",
      "Helping housemates get along and have a say in how the house runs",
    ],
    dayPhoto: "Housemates and a support worker doing the washing up together",
    whoIntro:
      "This support is for people who live in a group or shared home and need regular help with daily tasks. It is different from Supported Independent Living: it is everyday help in your home, funded from your Core Supports.",
    whoList: [
      "You live in a shared home or group arrangement",
      "You want help with daily tasks, from a little to a lot",
      "You would like a steady team who knows you and your housemates",
      "You or your family want clear updates and someone to call",
    ],
    fundingNotes: [
      "Support for daily tasks in a shared home is usually covered by the Assistance with Daily Life part of your Core Supports funding.",
      "Some support hours can be shared between housemates, which can help your plan go further.",
      "Hours, rates and how support is shared are agreed in a written service agreement.",
    ],
    faqs: [
      {
        q: "Is this the same as SIL?",
        a: "No. SIL is a specific funded support for people who need ongoing help at home. Daily tasks in shared living is everyday help with tasks like cooking, cleaning and personal care. We can help you work out which fits your plan.",
      },
      {
        q: "Do I need to move to use this support?",
        a: "No. If you already live in a shared home, we can come to you. Talk to us if you are thinking about a move.",
      },
      {
        q: "Can housemates share support hours?",
        a: "Sometimes. It depends on your plans and what everyone agrees to. We will talk it through with you.",
      },
      {
        q: "Who will support me?",
        a: "A small, consistent team, so you are not explaining yourself to someone new each visit.",
      },
    ],
    storyContext: "A participant or housemate describing how shared support works in their home",
    related: ["supported-independent-living", "personal-care-and-daily-living", "household-tasks-and-gardening"],
  },
  {
    slug: "personal-care-and-daily-living",
    name: "Personal care and daily living",
    officialName: "Assistance with daily personal activities",
    icon: "hand-heart",
    tagline: "Help with showering, dressing, meals and medication, at the pace you set.",
    metaDescription:
      "NDIS personal care in Melbourne: help with showering, dressing, meals and medication from a small, consistent team. Book a free chat on 1800 781 087.",
    budget: "Core Supports",
    category: "Assistance with Daily Life",
    heroPhrase: "your way",
    heroLead:
      "Help with showering, dressing, meals and medication, at the pace you set. The same small team visits, so you are never explaining yourself to a stranger.",
    heroPhoto: "Participant and support worker making breakfast together in a sunny home kitchen",
    dayIntro:
      "Personal care is the everyday support that gets the day started and finished well. You decide what help you want, how it is done and when. We fit around your routine, not the other way round.",
    dayExamples: [
      "Getting showered, dressed and ready in the morning, at your own speed",
      "Help with grooming: shaving, hair, skincare and getting ready to go out",
      "Planning and cooking meals you enjoy, or help with eating and drinking",
      "Reminders and prompts for medication, as set out in your support plan",
      "Help getting in and out of bed, a chair or the shower safely",
      "Evening routines, so you can wind down and go to bed when you choose",
    ],
    dayPhoto: "Support worker helping a participant choose an outfit for the day",
    whoIntro:
      "This support is for adults with disability who want a hand with personal tasks at home. It suits people who are living on their own, with family, or in shared housing.",
    whoList: [
      "You have an NDIS plan with Core Supports funding",
      "You want help with personal tasks, from a little to a lot",
      "You would like the same faces each visit, matched to your needs and language",
      "You or your family want clear updates and someone to call if plans change",
    ],
    fundingNotes: [
      "Personal care is usually covered by the Assistance with Daily Life part of your Core Supports funding.",
      "Core funding is flexible, so you can often move it between Core support types to suit your week.",
      "Our prices stay within the NDIS Pricing Arrangements and Price Limits, and we agree everything with you in a written service agreement first.",
    ],
    faqs: [
      {
        q: "Can I choose who helps me with personal care?",
        a: "Yes. We match you with a small team based on your needs, preferences, gender preference and language, and you can ask for a change at any time without needing to give a reason.",
      },
      {
        q: "What if I only need help a few times a week?",
        a: "That is fine. Support can be as little as one visit a week or several visits a day. We build a roster around your routine and adjust it as your needs change.",
      },
      {
        q: "Can you help with medication?",
        a: "We can give reminders and prompts as part of your support plan. If you need medication given to you, we will talk through what is needed and who is trained to do it safely before support starts.",
      },
      {
        q: "Will a family member be kept informed?",
        a: "Only if you want them to be. With your consent, we can share updates with a family member, carer or support coordinator in the way that suits you best.",
      },
    ],
    storyContext: "A participant or family member describing how morning routines feel now",
    related: ["household-tasks-and-gardening", "daily-living-and-life-skills", "travel-and-transport"],
  },
  {
    slug: "household-tasks-and-gardening",
    name: "Household tasks and gardening",
    officialName: "Household tasks",
    icon: "house",
    tagline: "Cleaning, laundry and keeping your garden the way you like it.",
    metaDescription:
      "NDIS household tasks and gardening in Melbourne: cleaning, laundry, bed-making and garden care so your home feels like yours. Call 1800 781 087.",
    budget: "Core Supports",
    category: "Assistance with Daily Life",
    heroPhrase: "feels like yours",
    heroLead:
      "Cleaning, laundry and garden care, done the way you like it. A calm, tidy home leaves more energy for the things you actually want to do.",
    heroPhoto: "Participant and support worker planting herbs in a raised garden bed",
    dayIntro:
      "Household support takes care of the jobs that are hard to manage because of your disability. You can do them with us, or we can do them for you. Either way, your home stays your home.",
    dayExamples: [
      "Vacuuming, mopping, dusting and cleaning the kitchen and bathroom",
      "Washing, drying, folding and putting away laundry",
      "Changing sheets and making beds",
      "Putting out the bins and keeping the house safe to move around",
      "Mowing, weeding, watering and looking after pot plants or veggie beds",
      "Keeping paths and entrances clear so you can get in and out easily",
    ],
    dayPhoto: "Participant folding laundry with a support worker in a bright living room",
    whoIntro:
      "This support is for people with disability who find it hard to keep up with cleaning or the garden because of their disability, and whose plan includes household tasks.",
    whoList: [
      "Your plan includes Core Supports for household tasks",
      "You want regular help, or a one-off catch-up after time in hospital",
      "You would like to build your own skills with someone alongside you",
      "You want the same worker who knows where things live in your home",
    ],
    fundingNotes: [
      "Household tasks are usually covered by the Assistance with Daily Life part of your Core Supports funding.",
      "Some heavier garden jobs may need a specialist service. We will tell you honestly if a job is outside what we do.",
      "Everything is agreed in a written service agreement before we start, with prices within NDIS price limits.",
    ],
    faqs: [
      {
        q: "Do I have to be home during household support?",
        a: "Usually yes, especially at the start, so we can learn how you like things done. If you would prefer to be out, we can talk about whether that is safe and suitable for you.",
      },
      {
        q: "Do you bring cleaning products and equipment?",
        a: "We usually use your own products and equipment, so you get the results and smells you are used to. If you have allergies or sensitivities, tell us and we will plan around them.",
      },
      {
        q: "Can you help with the garden as well as the house?",
        a: "Yes. Everyday garden care such as mowing, weeding and watering is part of this support. Big jobs like tree removal need a specialist, and we can help you find one.",
      },
      {
        q: "Can household tasks help me learn to do things myself?",
        a: "Yes. If you want to build your skills, we can work alongside you. You might also look at our daily living and life skills support.",
      },
    ],
    storyContext: "A participant describing what a calmer home has made possible",
    related: ["personal-care-and-daily-living", "daily-living-and-life-skills", "community-participation"],
  },
  {
    slug: "community-participation",
    name: "Community participation",
    officialName: "Access community, social and recreational activities",
    icon: "users",
    tagline: "Get out to the footy, the library, a class or a coffee with friends.",
    metaDescription:
      "NDIS community participation in Melbourne: support to get to the footy, classes, the gym, work or a coffee with friends. Book a free chat on 1800 781 087.",
    budget: "Core Supports",
    category: "Assistance with Social, Economic and Community Participation",
    heroPhrase: "your community",
    heroLead:
      "Support to get out and do what you enjoy: the footy, the library, a class, the gym or a coffee with friends. You choose where we go.",
    heroPhoto: "Participant and support worker laughing at a laneway café table",
    dayIntro:
      "Community participation means being part of the life around you. We go with you to the places and people that matter, and help with whatever makes getting there and joining in harder.",
    dayExamples: [
      "Going to the footy, the movies, a concert or a local market",
      "Joining a class: art, cooking, music, a language or a sport",
      "Visiting friends and family, or meeting new people with shared interests",
      "Getting to the gym, the pool or a walking group",
      "Volunteering, or building confidence for work and study",
      "Learning to use the tram, train or bus with someone beside you",
    ],
    dayPhoto: "Participant cheering in the stands at a local football match",
    whoIntro:
      "This support is for people with disability who want to take part in social, cultural, sporting or community life, and need some help to do it.",
    whoList: [
      "Your plan includes Core Supports for social and community participation",
      "You have goals about friendships, hobbies, fitness, work or study",
      "You would like a worker who shares your interests or speaks your language",
      "You want to build confidence to do more things on your own over time",
    ],
    fundingNotes: [
      "This support is usually covered by the Assistance with Social, Economic and Community Participation part of your Core Supports funding.",
      "Activity costs such as tickets, entry fees or meals are not covered by the NDIS. You pay for your own, and we talk about the worker's costs up front.",
      "Getting to and from activities may use your transport funding. We will explain how this works for your plan.",
    ],
    faqs: [
      {
        q: "Who pays for my ticket or class fees?",
        a: "The NDIS pays for the support, not the activity itself. You usually pay your own entry fees and meals. We agree up front how the worker's costs, such as their ticket, will be handled.",
      },
      {
        q: "Can I do different activities each week?",
        a: "Yes. Your support can change with the seasons, your interests and your energy. Tell us what you would like to try and we will plan it together.",
      },
      {
        q: "Can community participation help me get a job?",
        a: "It can help you build skills and confidence, such as travel, routines and meeting new people. Specific employment support is funded differently, and we can point you in the right direction.",
      },
      {
        q: "What if I feel anxious in busy places?",
        a: "We start small and go at your pace. We can plan quieter times, exit routes and breaks, so new places feel safe and manageable.",
      },
    ],
    storyContext: "A participant describing something new they now do each week",
    related: ["innovative-community-participation", "group-centre-activities", "travel-and-transport"],
  },
  {
    slug: "innovative-community-participation",
    name: "Innovative community participation",
    officialName: "Innovative community participation",
    icon: "sparkles",
    tagline: "Creative programs that build confidence and new connections.",
    metaDescription:
      "Innovative community participation in Melbourne: creative, goal-based programs that build confidence, skills and connections. Call Golden Disability on 1800 781 087.",
    budget: "Capacity Building Supports",
    category: "Increased Social and Community Participation",
    heroPhrase: "new connections",
    heroLead:
      "Creative, goal-based programs that help you try new things, build skills and meet people, with a clear path to doing more on your own.",
    heroPhoto: "Small group painting a community mural with a participant leading the design",
    dayIntro:
      "Innovative community participation is about building your capacity, not just keeping you busy. Each program has a goal, such as confidence, a skill or a new friendship circle, and a plan to get there.",
    dayExamples: [
      "Small-group creative programs: art, photography, music or drama",
      "Mainstream classes with support to start, then step back as you settle in",
      "Projects that lead somewhere, such as an exhibition, a performance or a market stall",
      "Building skills for volunteering or work in a real community setting",
      "Peer groups where you can share experiences and ideas",
      "Regular check-ins on your goals, so you can see your progress",
    ],
    dayPhoto: "Participant holding up their framed photograph at a community exhibition",
    whoIntro:
      "This support is for people who want to build skills and independence through community activities, and whose plan includes Capacity Building funding for social and community participation.",
    whoList: [
      "Your plan includes Increased Social and Community Participation funding",
      "You have goals about independence, confidence, skills or friendships",
      "You want to try mainstream activities with support to begin with",
      "You like having a clear plan and seeing how you are going",
    ],
    fundingNotes: [
      "This support is usually covered by the Increased Social and Community Participation part of your Capacity Building funding.",
      "Capacity Building funding is tied to the goals in your plan, so we link each program to those goals.",
      "Before we start, we agree the program, costs and how we will report your progress in a written service agreement.",
    ],
    faqs: [
      {
        q: "How is this different from community participation?",
        a: "Community participation helps you take part in activities. Innovative community participation is about building your skills so you can take part more independently over time, with goals and progress check-ins.",
      },
      {
        q: "Do I need a specific goal in my plan?",
        a: "Your plan needs Capacity Building funding for social and community participation, and goals that this support helps with. We can look at your plan with you and check.",
      },
      {
        q: "Are programs one-to-one or in groups?",
        a: "Both. Some people start one-to-one and move into a small group when they feel ready. We will suggest what fits your goals and comfort level.",
      },
      {
        q: "Will I get updates on my progress?",
        a: "Yes. We check in on your goals regularly and can share a short progress summary with you, your family or your support coordinator if you want.",
      },
    ],
    storyContext: "A participant describing a skill or project they are proud of",
    related: ["community-participation", "group-centre-activities", "daily-living-and-life-skills"],
  },
  {
    slug: "daily-living-and-life-skills",
    name: "Daily living and life skills",
    officialName: "Development of daily living and life skills",
    icon: "graduation-cap",
    tagline: "Learn cooking, budgeting and travel skills to grow your independence.",
    metaDescription:
      "NDIS life skills in Melbourne: learn cooking, budgeting, shopping and travel skills at your pace to grow your independence. Book a free chat on 1800 781 087.",
    budget: "Capacity Building Supports",
    category: "Improved Daily Living",
    heroPhrase: "on your own terms",
    heroLead:
      "Learn the everyday skills you want, such as cooking, budgeting, shopping and getting around, one step at a time, with someone who believes you can.",
    heroPhoto: "Participant chopping vegetables while a support worker watches and encourages",
    dayIntro:
      "Life skills support is teaching, not doing. We break skills into small steps, practise them in real places, and slowly step back as you take over. You set the goals; we help you reach them.",
    dayExamples: [
      "Planning, shopping for and cooking simple, healthy meals",
      "Managing money: budgeting, paying bills and using a bank card",
      "Building routines for mornings, chores and appointments",
      "Learning to travel a route on your own, from the first trip to the last",
      "Using a phone, calendar or apps to stay organised",
      "Getting ready to move out of home or into a new living arrangement",
    ],
    dayPhoto: "Participant using a self-checkout at the supermarket with a support worker nearby",
    whoIntro:
      "This support is for people with disability who want to become more independent at home and in the community, and whose plan includes Capacity Building funding for daily living.",
    whoList: [
      "Your plan includes Improved Daily Living funding",
      "You have goals about independence, home life or moving out",
      "You learn best by doing, in real places, at your own pace",
      "You want regular progress updates for your plan review",
    ],
    fundingNotes: [
      "Life skills support is usually covered by the Improved Daily Living part of your Capacity Building funding.",
      "Because Capacity Building funding is goal-based, we set clear goals with you and track progress for your plan review.",
      "We agree hours, prices and reporting in a written service agreement before we start.",
    ],
    faqs: [
      {
        q: "How long does it take to learn a new skill?",
        a: "Everyone is different. Some skills take a few weeks, others a few months. We break each skill into small steps and celebrate progress along the way.",
      },
      {
        q: "Can family be involved in practising skills?",
        a: "Yes, if you want them to be. Families often help practise between sessions, and we can show them the steps we are working on.",
      },
      {
        q: "Will this help with my plan review?",
        a: "Yes. We keep notes on your goals and progress and can provide a summary to help show what is working and what you need next.",
      },
      {
        q: "What if I only want to learn one thing?",
        a: "That is fine. Many people start with one skill, such as cooking or catching the tram, and add more later.",
      },
    ],
    storyContext: "A participant or parent describing a first time doing something independently",
    related: ["personal-care-and-daily-living", "travel-and-transport", "household-tasks-and-gardening"],
  },
  {
    slug: "life-transition-support",
    name: "Life transition support",
    officialName: "Life transition planning, including mentoring, peer support and individual skill development",
    icon: "compass",
    tagline: "Steady help through big changes, like leaving school, moving or starting work.",
    metaDescription:
      "NDIS life transition support in Melbourne: help with big changes like leaving school, moving home or starting work. Call 1800 781 087.",
    budget: "Capacity Building Supports",
    category: "Improved Daily Living",
    heroPhrase: "your next step",
    heroLead:
      "Big changes are easier with someone beside you. We help you plan the next step, build the skills you need and feel confident making it.",
    heroPhoto: "Young adult and a support worker looking at a map and a plan together",
    dayIntro:
      "A life transition is any big change: leaving school, moving out, starting work or study, or changing how you live. We help you plan it, practise what you need and settle in, at a pace that feels right.",
    dayExamples: [
      "Talking through what you want next and turning it into a plan",
      "Practising skills for the change, like travel training or managing money",
      "Visiting a new place, course or workplace before you start",
      "Support on the first days, so a new routine feels safe",
      "Connecting with peers and mentors who have been through similar changes",
      "Checking in afterwards and adjusting the plan if something is not working",
    ],
    dayPhoto: "Participant and a support worker practising a new route on public transport",
    whoIntro:
      "This support is for people facing a big change who want planned help to get through it. It suits young people leaving school, adults moving to new housing and anyone starting a new chapter.",
    whoList: [
      "You have a big change coming up, or one that has just happened",
      "You want to build skills and confidence for the next step",
      "Your plan includes Capacity Building funding",
      "You would like support from someone who will see it through with you",
    ],
    fundingNotes: [
      "Life transition support is usually covered by the Capacity Building Supports part of your plan.",
      "It is time-limited by design: the aim is to build skills so you need less help over time.",
      "Goals, hours and costs are agreed in a written service agreement, and we review them with you.",
    ],
    faqs: [
      {
        q: "What counts as a life transition?",
        a: "Leaving school, moving out or into a new home, starting work or study, or any big change in how you live. If you are not sure it counts, ask us.",
      },
      {
        q: "How long does support last?",
        a: "It depends on the change and your goals. We agree a plan with you, check in often and finish when you feel ready.",
      },
      {
        q: "Can my family be involved?",
        a: "Yes, as much or as little as you like. You decide who is part of the plan.",
      },
      {
        q: "Is it part of my NDIS plan?",
        a: "It needs Capacity Building funding in your plan. If you are not sure, we can help you check or prepare for your plan review.",
      },
    ],
    storyContext: "A participant or family member describing a big change and how it went",
    related: ["daily-living-and-life-skills", "community-participation", "travel-and-transport"],
  },
  {
    slug: "travel-and-transport",
    name: "Travel and transport",
    officialName: "Assistance with travel and transport",
    icon: "car",
    tagline: "Safe, reliable trips to appointments, work and the things you enjoy.",
    metaDescription:
      "NDIS travel and transport in Melbourne: safe, reliable trips to appointments, work, study and activities. Call Golden Disability on 1800 781 087.",
    budget: "Core Supports",
    category: "Transport",
    heroPhrase: "where you need to be",
    heroLead:
      "Safe, reliable trips to appointments, work, study and the things you enjoy, with a familiar person who waits, helps and gets you home.",
    heroPhoto: "Participant using a wheelchair boarding an accessible van with a support worker",
    dayIntro:
      "Transport support gets you where you need to go when public transport or driving is not possible or not safe. It can be a door-to-door trip, or support to learn to travel on your own.",
    dayExamples: [
      "Trips to medical, therapy and other appointments",
      "Getting to and from work, study or a day program",
      "Shopping trips, banking and errands",
      "Visiting family and friends, or getting to social activities",
      "Help planning trips and booking accessible transport",
      "Support to learn and practise a public transport route",
    ],
    dayPhoto: "Support worker and participant checking a tram timetable at a city stop",
    whoIntro:
      "This support is for people with disability who cannot use public transport without help, or need someone with them on the way, and whose plan includes transport funding.",
    whoList: [
      "Your plan includes Core Supports transport funding",
      "You need help getting to appointments, work, study or activities",
      "You would like someone who stays with you, not just a driver",
      "You want to build skills to travel more independently over time",
    ],
    fundingNotes: [
      "Transport is part of Core Supports. Some plans pay transport funding to you directly, and others pay providers. We will check how yours works.",
      "Support worker time during a trip may be funded from a different part of your plan, depending on the activity.",
      "We explain every cost before the first trip and agree it in a written service agreement.",
    ],
    faqs: [
      {
        q: "Do you have wheelchair-accessible vehicles?",
        a: "Tell us what you need and we will tell you honestly what we can provide. If we cannot provide the right vehicle, we will help you arrange accessible transport that suits you.",
      },
      {
        q: "Will my support worker wait with me at appointments?",
        a: "Yes, if that is part of your support. Many people like a familiar face in the waiting room and help remembering what was said.",
      },
      {
        q: "How do I pay for transport?",
        a: "It depends on how your plan is set up. Some people receive transport funding directly, others have it paid to providers. We will look at your plan with you.",
      },
      {
        q: "Can you help me learn to catch public transport?",
        a: "Yes. We can practise a route with you until you feel confident to do it on your own. This is often funded as life skills support.",
      },
    ],
    storyContext: "A participant describing getting to work or appointments reliably",
    related: ["community-participation", "daily-living-and-life-skills", "personal-care-and-daily-living"],
  },
  {
    slug: "group-centre-activities",
    name: "Group centre activities",
    officialName: "Group and centre-based activities",
    icon: "palette",
    tagline: "Art, music, learning and friendship in a safe, welcoming space.",
    metaDescription:
      "NDIS group and centre-based activities in Melbourne: art, music, cooking, learning and friendship in a safe, welcoming space. Call 1800 781 087.",
    budget: "Core Supports",
    category: "Assistance with Social, Economic and Community Participation",
    heroPhrase: "your people",
    heroLead:
      "A safe, engaging place to enjoy creative, educational and social activities, build new skills and make friends who get it.",
    heroPhoto: "Group art session at the centre, participants laughing as they paint",
    dayIntro:
      "Group centre activities bring people together in a welcoming space for creative, educational and social experiences. You choose the sessions you enjoy, and we make sure everyone can take part.",
    dayExamples: [
      "Art and craft sessions: painting, pottery, collage and textiles",
      "Music and movement, from drumming circles to dance",
      "Cooking together and sharing a meal",
      "Games, quizzes and social afternoons",
      "Skills workshops, such as using technology or staying safe online",
      "Outings planned by the group, to places the group chooses",
    ],
    dayPhoto: "Participants sharing a meal they cooked together at the centre",
    whoIntro:
      "This support is for people with disability who enjoy being with others, want a regular routine, and would like support to take part in group activities.",
    whoList: [
      "Your plan includes Core Supports for social and community participation",
      "You enjoy small groups and a regular weekly routine",
      "You want to make friends and try new activities",
      "Your family would value a few hours of reliable, safe support",
    ],
    fundingNotes: [
      "Group and centre-based activities are usually covered by the Assistance with Social, Economic and Community Participation part of your Core Supports funding.",
      "NDIS group rates depend on the size of the group. Some activities have a small materials cost, which we always tell you about first.",
      "Sessions, prices and any extra costs are agreed in a written service agreement.",
    ],
    faqs: [
      {
        q: "Where is the centre?",
        a: "Our group centre location and session times will be listed here. Call us on 1800 781 087 to ask about the current program and visit before you join.",
      },
      {
        q: "How big are the groups?",
        a: "We keep groups small so everyone gets attention and the room stays calm. Tell us if you prefer quieter sessions and we will suggest the right ones.",
      },
      {
        q: "Can I try a session before I commit?",
        a: "Yes. Come and visit, meet the team and see a session. There is no pressure to sign up on the day.",
      },
      {
        q: "Can I come with my own support worker?",
        a: "Usually yes. Talk to us first so we can plan the session and make sure everyone has what they need.",
      },
    ],
    storyContext: "A participant or family member describing friendships made at the centre",
    related: ["community-participation", "innovative-community-participation", "travel-and-transport"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicePath = (slug: string) => `/services/${slug}`;
