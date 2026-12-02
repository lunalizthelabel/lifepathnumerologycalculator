/**
 * Text for the Personal Year 2027 pages (/personal-year-2027/[number]).
 * Same house rules as the life path pages: no dashes as punctuation, no named
 * sources, themes and reflection only, never predictions or advice on health,
 * money or legal matters.
 */
export const PY_YEAR = 2027;

export type PersonalYearPage = {
  /** Short name used in headings, for example "The year of new beginnings". */
  title: string;
  /** What the year tends to feel like. */
  overview: string;
  /** Themes in relationships. */
  love: string;
  /** Themes in work and projects. */
  work: string;
  /** Three practical ways to use the year. */
  tips: [string, string, string];
};

export const PERSONAL_YEAR_PAGES: Record<number, PersonalYearPage> = {
  1: {
    title: 'The year of new beginnings',
    overview: 'A personal year 1 opens a new nine year cycle. After the closing mood of the year before, energy tends to return, and with it a wish to start something that is yours. Many people describe a 1 year as the feeling of a blank page: exciting, slightly exposed, and full of choices that only they can make.',
    love: 'Relationships in a 1 year often turn on independence. You may want more room to follow your own direction, or you may feel ready to begin something new with someone. It is a good year to be clear about what you want, because the tone you set now tends to carry forward.',
    work: 'Work themes centre on initiative. New roles, new projects and new skills tend to feel more natural than in other years. What you begin does not need to be large. It needs to be something you would be glad to still be growing nine years from now.',
    tips: ['Write down what you want the next cycle to be about.', 'Start one thing you have been postponing.', 'Practise deciding without waiting for everyone to agree.'],
  },
  2: {
    title: 'The year of patience and partnership',
    overview: 'A personal year 2 is slower and quieter than the year before it. What was started in the 1 year now needs time to take root. Progress tends to come through cooperation, timing and small adjustments, which can feel frustrating if you expect the pace of a new beginning to continue.',
    love: 'This is the most relationship centred year of the cycle. Closeness, listening and compromise come to the foreground, and sensitivities run higher than usual. It is a good year to deepen a bond, to repair one, or to notice which connections give as much as they take.',
    work: 'At work a 2 year favours teamwork over solo effort. Details matter, and so does diplomacy. You may find yourself in a supporting or connecting role. Much of what you do this year is groundwork that becomes visible later.',
    tips: ['Let things develop at their own pace before you push.', 'Invest time in one or two relationships that matter.', 'Pay attention to details you would normally skip.'],
  },
  3: {
    title: 'The year of expression and joy',
    overview: 'A personal year 3 is lighter and more social. After the patience of the 2 year, things begin to show. Ideas flow, invitations arrive, and you may feel a stronger pull to create, speak, write or simply enjoy yourself. It is often remembered as one of the more enjoyable years of the cycle.',
    love: 'Relationships in a 3 year benefit from play. Conversation, humour and shared fun come easily, and new friendships form quickly. It is a good year to say what you feel out loud, and to bring some lightness back into a bond that has become all logistics.',
    work: 'Work themes centre on communication and creativity. Presenting, writing, teaching, designing and networking are all supported. The challenge is focus, because so many things look interesting at once. Choosing a few and finishing them makes the difference.',
    tips: ['Give one creative idea a regular slot in your week.', 'Say yes to more social invitations than usual.', 'Finish what you start before adding the next thing.'],
  },
  4: {
    title: 'The year of building',
    overview: 'A personal year 4 asks for effort. After the expansion of the 3 year, it is time to give things structure. The mood is practical: routines, planning, health habits, a home that works. It can feel like a lot of work with little applause, and it is also the year that makes the rest of the cycle stable.',
    love: 'Relationships in a 4 year are about reliability. Shared plans, practical matters and everyday commitment take centre stage. It is less a year of romance than of proving, through ordinary actions, that you can count on each other.',
    work: 'This is a strong year for steady progress. Systems, skills and long projects all benefit from patient attention. Shortcuts tend not to hold. What you organise and build now usually supports you for years.',
    tips: ['Pick one area of life and put it properly in order.', 'Build a routine you can keep on your worst day.', 'Plan real rest, so discipline does not become strain.'],
  },
  5: {
    title: 'The year of change and freedom',
    overview: 'A personal year 5 sits in the middle of the cycle and it tends to shake things loose. After the discipline of the 4 year, life speeds up. Unexpected opportunities, travel, new people and a general restlessness are common themes. What has become too tight is hard to ignore.',
    love: 'Relationships in a 5 year need air. You may want more variety, more honesty or more space, and so may the people close to you. Existing bonds do well when you try new things together. New connections can be exciting, and it is worth giving them time before deciding what they are.',
    work: 'Work themes centre on movement. A change of role, field or approach often comes up for consideration. Versatility is your best asset this year. Rigid plans tend to break, so it helps to hold them loosely.',
    tips: ['Try something that is new to you every month.', 'Notice what you have outgrown before deciding what to do about it.', 'Keep a few anchors in place while everything else moves.'],
  },
  6: {
    title: 'The year of home and responsibility',
    overview: 'A personal year 6 turns attention to the people and places you are responsible for. After the motion of the 5 year, there is a pull towards home, family, commitment and care. Others may lean on you more than usual. It is a warm year, and a demanding one.',
    love: 'This is the year of the cycle most associated with commitment. Relationships deepen, families change shape, and questions about what you owe each other come up. It is a good year to make a home, in whatever sense that means for you, and to mend what needs mending.',
    work: 'At work a 6 year brings responsibility. You may be asked to lead, to mentor, or to look after a team or a client more closely. Service and quality are noticed. The risk is taking on so much for others that your own work comes last.',
    tips: ['Decide which responsibilities are truly yours.', 'Make your home a place that restores you.', 'Ask for help at least once when you would normally cope alone.'],
  },
  7: {
    title: 'The year of reflection',
    overview: 'A personal year 7 is the quiet year of the cycle. After the outward focus of the 6 year, attention turns inward. You may want more time alone, more depth, and fewer obligations. It is a year for study, rest, and honest questions about what the first six years have taught you.',
    love: 'Relationships in a 7 year can feel more distant, simply because you need more solitude. It helps to say so plainly. Bonds that allow for silence and real conversation tend to deepen. It is a better year for understanding a relationship than for forcing a decision about it.',
    work: 'Work themes centre on learning and specialising. Research, training, writing and anything that needs concentration are supported. Outward results may be modest this year. What you understand now often becomes the basis of what you achieve in the year that follows.',
    tips: ['Protect regular time alone, without a screen.', 'Study one subject you have always wanted to understand.', 'Stay in touch with a few people so quiet does not become isolation.'],
  },
  8: {
    title: 'The year of ambition and results',
    overview: 'A personal year 8 is about effort meeting outcome. After the reflection of the 7 year, you tend to return to the world with more clarity and more drive. Themes of authority, recognition and personal power come forward. It is often the year in which earlier work shows what it is worth.',
    love: 'Relationships in an 8 year have to share space with ambition. You may be busier than usual, and a partner may feel it. The bonds that do well are the ones where goals are discussed openly and time together is planned as seriously as work is.',
    work: 'This is the most career focused year of the cycle. Leadership, larger responsibilities and bolder goals tend to feel within reach. It rewards organisation and realistic judgement. It is also a year in which overreach is noticed quickly.',
    tips: ['Name one goal that matters and organise around it.', 'Take your own authority seriously in how you present your work.', 'Check that what you are chasing is still what you want.'],
  },
  9: {
    title: 'The year of completion',
    overview: 'A personal year 9 closes the nine year cycle. The mood is one of finishing, sorting and letting go. Things that have run their course tend to make themselves known, whether they are habits, roles, belongings or old stories about yourself. It can be emotional, and it clears the ground for the new cycle that follows.',
    love: 'Relationships in a 9 year are seen with unusual honesty. Some deepen through forgiveness and a fresh understanding. Others reach a natural end. It is a generous year, good for gratitude, for making peace, and for saying what has gone unsaid.',
    work: 'Work themes centre on completion. Finishing projects, handing things over and tidying loose ends are all supported. Many people feel less drive to begin something brand new, and that is in keeping with the year. Giving back, teaching and sharing what you know fit well.',
    tips: ['List what feels finished, and thank it for what it gave you.', 'Clear out one cupboard, one inbox, one old obligation.', 'Leave room in the calendar. The next cycle starts soon enough.'],
  },
};

/** Personal year for a given calendar year, reduced to 1 to 9 (11 becomes 2, 22 becomes 4). */
export function personalYearFor(birthDate: string, year: number): { number: number; master: number | null } {
  const [, month, day] = birthDate.split('-');
  let total = (day + month + String(year)).split('').reduce((sum, d) => sum + Number(d), 0);
  let master: number | null = null;
  while (total > 9) {
    if (total === 11 || total === 22) master = total;
    total = String(total).split('').reduce((sum, d) => sum + Number(d), 0);
  }
  return { number: total, master };
}
