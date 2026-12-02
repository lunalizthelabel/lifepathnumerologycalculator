/**
 * Longer text for the individual life path pages (/life-path-number/[number]).
 * The short profile (name, keywords, description, strengths, challenges) comes
 * from NUMBER_MEANINGS; this file adds what only these pages show.
 *
 * House rules for this text: no dashes as punctuation, no named authors or
 * sources, and nothing that reads as a prediction or as advice on health,
 * money or legal matters.
 */
export type LifePathPage = {
  /** How this number tends to show up in close relationships. */
  love: string;
  /** How this number tends to show up in work and vocation. */
  work: string;
  /** The pattern on a hard day. */
  shadow: string;
  /** What growing into the number looks like. */
  growth: string;
};

export const LIFE_PATH_PAGES: Record<number, LifePathPage> = {
  1: {
    love: 'In relationships a 1 wants a partner, not a follower and not a boss. You are loyal and direct, and you show love by acting: fixing the problem, making the plan, going first. What you find hard is asking for help, because needing someone can feel like losing ground. The relationships that last are the ones where your independence is respected and you still let yourself be known.',
    work: 'A 1 works best with room to decide. You are at your strongest when something has to be started, whether that is a business, a project, or a new way of doing an old task. Roles with ownership suit you far better than roles built on waiting for approval. You are less suited to long stretches of maintenance, and you tend to lose interest once the thing runs by itself.',
    shadow: 'On a hard day the 1 turns self-reliance into a wall. You push ahead alone, read advice as criticism, and mistake being first for being right. Impatience shows up as sharpness with people who move at a slower pace than you do.',
    growth: 'Growth for a 1 is learning that leading and listening belong together. The courage to begin is already yours. The work is to stay with what you start, to share the credit, and to trust that asking for support takes nothing away from who you are.',
  },
  2: {
    love: 'A 2 is made for partnership. You notice the small things: a change in tone, a tired look, the thing nobody said out loud. You give attention generously and you make the people close to you feel understood. The risk is that you adapt so well that your own wishes disappear from the conversation. A relationship works for you when your needs are spoken as clearly as you hear everyone else’s.',
    work: 'At work a 2 is the person who makes a group function. You mediate, you connect people, and you catch the detail that others miss. Supporting roles, advisory work, care, design, and anything that depends on reading people tend to fit. You do your best work in calm settings and your worst in constant conflict, which drains you faster than most people realise.',
    shadow: 'On a hard day the 2 keeps the peace at its own expense. You say yes while meaning no, replay conversations for hours, and take a passing remark as proof that something is wrong. Indecision often hides a fear of disappointing someone.',
    growth: 'Growth for a 2 is treating your own needs as part of the harmony you are trying to keep. Your sensitivity is accurate far more often than you give it credit for. Trusting it, and saying what you see, turns a quiet gift into real influence.',
  },
  3: {
    love: 'A 3 brings warmth, humour and play into a relationship. You love through words and attention, and you need a partner who enjoys you at full volume. When things get heavy you may reach for a joke or change the subject, which can leave the real conversation unfinished. You thrive with someone who delights in your expressiveness and also invites you to stay with the harder feelings.',
    work: 'A 3 does its best work where ideas need a voice. Writing, teaching, performing, design, marketing, hosting, and any role built on communication tend to suit you. You generate ideas quickly and you lift the mood of a team. Finishing is the harder part: routine tasks and long solitary stretches wear down the enthusiasm that powers everything else.',
    shadow: 'On a hard day the 3 scatters. You start five things, finish none, and hide disappointment behind charm. Criticism of your work can land as criticism of you, and your mood can swing with the reaction of the room.',
    growth: 'Growth for a 3 is giving your talent a container. Choosing one project and carrying it all the way through does not limit your creativity. It is what lets other people finally see how much of it there is.',
  },
  4: {
    love: 'A 4 loves through reliability. You are the one who shows up, keeps promises, and builds a shared life step by step. Grand gestures are not your language, and you may assume that your steady effort speaks for itself when a partner is waiting to hear the words. You do well with someone who values loyalty and brings a little spontaneity into your well-ordered world.',
    work: 'Work is where a 4 feels most at home. You are thorough, honest and patient with process, which makes you valuable anywhere that quality matters: building, engineering, finance, operations, craft, administration. You prefer clear expectations and you distrust shortcuts. Sudden changes of direction are costly for you, because you have usually already laid the groundwork for the first plan.',
    shadow: 'On a hard day the 4 confuses control with safety. You hold to the plan after it has stopped working, carry more than your share without saying so, and measure your worth in hours. Rest starts to feel like something you have to earn.',
    growth: 'Growth for a 4 is letting the structure serve the life, not the other way round. Your discipline is a real strength. It becomes a far greater one when you allow room for change, for play, and for work that is good enough.',
  },
  5: {
    love: 'A 5 needs room to breathe, even in love. You are curious, physical, funny and hard to pin down, and you bring movement into any relationship. Routine can feel like a slow narrowing, so you may pull away just as things become settled. You do best with a partner who has a full life of their own and who understands that freedom and loyalty can sit side by side.',
    work: 'A 5 thrives on variety. Travel, sales, media, events, entrepreneurship, emergency work, and any role where no two days look alike tend to fit. You learn fast, adapt faster, and talk easily with almost anyone. A job with one desk and one task for years on end is the hardest thing you can be asked to do.',
    shadow: 'On a hard day the 5 treats every restriction as a cage. You change course to escape discomfort, overdo whatever feels good, and leave before finding out what staying could have offered. Restlessness can pass for a plan.',
    growth: 'Growth for a 5 is discovering that depth is its own kind of adventure. Freedom does not disappear when you commit. Choosing something on purpose, and staying long enough to master it, is often the experience you have been looking for.',
  },
  6: {
    love: 'A 6 is devoted. Home, family and close friends sit at the centre of your life, and you look after them with real skill. You remember what people need and you provide it before they ask. The difficulty is receiving the same care, and resisting the urge to improve the people you love. You flourish with a partner who notices when you are tired and looks after you in return.',
    work: 'A 6 is drawn to work that helps or heals: teaching, health care, counselling, hospitality, community roles, and anything involving beauty and the home. You take responsibility seriously and colleagues lean on you. That same quality makes it easy to end up doing the work of three people, because saying no feels like letting someone down.',
    shadow: 'On a hard day the 6 gives until resentment sets in. You take on problems that are not yours to solve, hold everyone to a standard nobody can meet, yourself included, and feel unappreciated without having asked for anything.',
    growth: 'Growth for a 6 is learning that care includes you. Letting other people carry their own lessons is a form of respect. When you give from a full cup, your help becomes lighter, warmer and far more welcome.',
  },
  7: {
    love: 'A 7 loves deeply and shows it quietly. You need time alone the way other people need company, and a partner has to understand that your withdrawal is rest and not rejection. Small talk tires you, real conversation feeds you. Trust comes slowly, and once given it runs deep. You do well with someone independent, honest, and comfortable with silence.',
    work: 'A 7 belongs wherever something needs to be understood properly. Research, analysis, technology, science, writing, investigation, and specialised craft all suit a mind that keeps asking why. You produce your best thinking alone or in very small groups. Open offices, office politics and constant meetings cost you more energy than the work itself.',
    shadow: 'On a hard day the 7 retreats into its own head. You analyse a feeling without ever having it, assume the worst about people’s motives, and keep everyone at a careful distance. Solitude slides into isolation.',
    growth: 'Growth for a 7 is letting what you know be shared. Your insight is of little use locked away. Trusting a few people with your inner world, and trusting your intuition as much as your analysis, is where knowledge turns into wisdom.',
  },
  8: {
    love: 'An 8 loves with protection and provision. You take care of the people in your life in practical, substantial ways, and you are fiercely loyal. Showing softness is harder, and work can take the hours a relationship needs. You are best matched with a partner who is strong in their own right, who is unimpressed by status, and with whom you can put the armour down.',
    work: 'An 8 is built for responsibility. Management, business, finance, law, property, and any role with real stakes tend to suit you. You see how the parts fit together and you are comfortable making the hard call. You need to see results, and you are happiest when what you are building is something you believe in, not only something that pays.',
    shadow: 'On a hard day the 8 measures everything, including itself, by results. You push through exhaustion, tighten your grip when things feel uncertain, and read vulnerability as weakness. Winning starts to matter more than what is being won.',
    growth: 'Growth for an 8 is using power in service of something beyond yourself. Your ability to make things happen is rare. It becomes a legacy when it is paired with generosity, patience, and a definition of success that includes the people beside you.',
  },
  9: {
    love: 'A 9 loves widely. You are generous, romantic and forgiving, and you tend to see the best version of a person. Because your care reaches so many people, a partner can sometimes feel one among many. You may also stay in something long after it is finished. You do well with someone who shares your ideals and who reminds you that your own needs count too.',
    work: 'A 9 wants work that means something. Teaching, the arts, health care, charity work, advocacy, counselling, and any role with a wider purpose tend to fit. You are good with people from every background and you think in terms of the whole. Work that serves only profit leaves you flat, however well it is going.',
    shadow: 'On a hard day the 9 carries what is not its to carry. You give more than you have, hold on to old hurts and old chapters, and feel let down when the world does not match your ideals. Sacrifice can become a habit.',
    growth: 'Growth for a 9 is learning to finish and to release. Letting go is not the opposite of love. Every ending you allow makes room for the next thing your compassion is meant to reach, and that includes compassion for yourself.',
  },
  11: {
    love: 'An 11 feels everything in a relationship, often before a word has been said. You are perceptive, idealistic and intense, and you long for a bond that goes beyond the everyday. That sensitivity means conflict and criticism hit hard. You do best with a partner who is steady and kind, who takes your intuition seriously, and who helps you come back to earth when your nerves run high.',
    work: 'An 11 is at its best when it can inspire. Teaching, counselling, the arts, writing, design, spiritual work, and any role where insight matters more than routine tend to fit. You often see where things are heading before others do. You need meaning in your work, and you need recovery time, because your system takes in far more than most.',
    shadow: 'On a hard day the 11 is overwhelmed by its own antenna. You absorb the mood of every room, doubt the very intuition that makes you unusual, and swing between big vision and paralysis. Nervous energy has nowhere to go.',
    growth: 'Growth for an 11 is grounding. A daily rhythm, a body that is looked after, and one small practical step at a time are what allow the vision to arrive in the world. Your sensitivity is the instrument, and it needs care to stay in tune.',
  },
  22: {
    love: 'A 22 brings seriousness and staying power to love. You build a relationship the way you build everything else: for the long term, with a clear sense of what it could become. Your focus on the larger mission can leave a partner feeling second to the work. You are well matched with someone practical and warm, who believes in what you are building and insists that you also live.',
    work: 'A 22 thinks in systems and in decades. Architecture, engineering, large organisations, public service, social enterprise, and any project meant to outlast its founder tend to suit you. You combine an eye for the big picture with patience for the details. You are least satisfied by small goals, and you may wait a long time before the right scale of work appears.',
    shadow: 'On a hard day the 22 is crushed by its own expectations. You take on more than one person can hold, freeze in front of a task because it has to be done perfectly, and judge yourself against a future that has not happened yet.',
    growth: 'Growth for a 22 is patience with the building process. Large things are made of ordinary days. Trusting other people with part of the load, and starting before the plan is perfect, is how the vision finally leaves the drawing board.',
  },
  33: {
    love: 'A 33 loves with rare devotion. You see the potential in people and you give your care without keeping count. Partners and family experience you as a source of comfort and guidance. The danger is a relationship that becomes one-directional, with you as the permanent giver. You need a partner who looks after you with the same tenderness you offer everyone else.',
    work: 'A 33 is drawn to work that teaches, heals or uplifts. Education, counselling, health care, the arts, community leadership, and work with children or people in need all fit. You lead by example far more than by instruction. You find it hard to set limits on what you give, and you can stay too long in roles that take more than they return.',
    shadow: 'On a hard day the 33 disappears into service. You feel responsible for the wellbeing of everyone around you, ignore your own limits, and carry guilt whenever you put yourself first. Exhaustion arrives quietly.',
    growth: 'Growth for a 33 is building your own foundation first. Rest, boundaries and joy are not selfish. They are what keep your compassion alive for the long run, and they teach the people around you that caring for others starts with caring for yourself.',
  },
};
