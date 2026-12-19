/**
 * Wedding content: everything a guest reads lives here.
 *
 * To re-use this invitation, replace the values in this file. Integrations (map
 * link, RSVP service) are in ../config.js and colours/fonts in css/tokens.css.
 *
 * {tokens} are filled in automatically, so names and places are typed once:
 *   {first} {second} {couple} {monogram} {venue} {town} {ceremonySpace} {receptionSpace}
 *   {arrival} {ceremonyTime} {receptionTime} {dress}
 *
 * SHOWCASE: Amara & Julian, their story and Witolien Manor are fictional.
 */

export const wedding = {
  /** Used for the calendar file name and the browser-storage key. */
  slug: 'a-story-worth-unfolding',

  couple: {
    first: 'Amara',
    second: 'Julian',
    monogram: ['A', 'J'],
  },

  /** Local wall-clock times at the venue. The weekday is derived, never typed. */
  event: {
    date: '2027-09-18',
    /** Showcase only: move the date on when it passes. Set to false for a real wedding. */
    rollForward: true,
    utcOffset: '+02:00',
    timeZone: 'Africa/Johannesburg',
    arrivalTime: '16:15',
    ceremonyTime: '16:30',
    receptionTime: '18:30',
    endTime: '23:30',
  },

  venue: {
    name: 'Witolien Manor',
    city: 'Franschhoek',
    country: 'South Africa',
    ceremonySpace: 'The White Garden',
    receptionSpace: 'The Orchard Terrace',
  },

  opening: {
    hosts: 'Together with their families',
    cta: 'Tap to begin',
    hint: 'or scroll',
    insideTitle: 'A Story Worth Unfolding',
  },

  beginning: {
    eyebrow: 'Chapter One',
    title: 'The Beginning',
    statement: 'Every great story begins with two people.',
    lede: 'And somehow, somewhere between a thousand ordinary moments, their story became something extraordinary.',
    announcement: 'are getting married.',
    scrollCue: 'Scroll to unfold',
  },

  story: {
    eyebrow: 'Chapter Two',
    title: 'Their Story',
    intro: 'Some stories are written in years. Theirs was written in moments.',
    /** Give each milestone either `yearsBefore` (counted back from the wedding) or a fixed `year`. */
    milestones: [
      {
        yearsBefore: 8,
        title: 'The first hello.',
        text: 'Two strangers, the last free table in a crowded harbour café, and a pot of tea that lasted until closing time.',
        ornament: 'sprite-sprig-dark',
      },
      {
        yearsBefore: 6,
        title: 'The first adventure.',
        text: 'A slow train, the wrong stop, and a mountain village neither of them had meant to find. They stayed the weekend.',
        ornament: 'sprite-leaf-gold',
      },
      {
        yearsBefore: 4,
        title: 'The moment everything changed.',
        text: 'A small flat, two mismatched mugs, and the quiet realisation that home was no longer a place, but a person.',
        ornament: 'sprite-blossom',
      },
      {
        yearsBefore: 1,
        title: 'Forever begins here.',
        text: 'A winter morning in {town}, frost on the vines, and a question {second} had carried for months. {first} said yes before he finished asking.',
        ornament: 'sprite-blossom-brown',
      },
    ],
  },

  nextChapter: {
    eyebrow: 'Chapter Three',
    lead: ['And now,', 'the next chapter…'],
    cardTitle: 'The Wedding',
    timePhrase: 'at half past four in the afternoon',
  },

  ceremony: {
    eyebrow: 'Chapter Four',
    title: 'The Ceremony',
    invitation: 'Please join us as we say “I do.”',
    details: [
      { label: 'Where', value: '{ceremonySpace}, {venue}' },
      { label: 'Arrival', value: 'Kindly be seated by {arrival}' },
    ],
    note: 'We will marry outdoors, among the white blossom. For those few minutes, we invite you to put your phone away and simply be there with us.',
  },

  celebration: {
    transition: 'And as the sun sets behind the mountains…',
    eyebrow: 'Chapter Five',
    title: 'After “I do”',
    subtitle: ['Dinner', 'Dancing', 'Celebration'],
    photo: { name: 'festoon', alt: 'One long table set for dinner outdoors at dusk, lit by candles and strings of lights' },
    /** The first item starts at the reception time unless it has its own. */
    programme: [
      { title: 'Dinner under the lights', text: 'One long table on {receptionSpace}, candlelight, and every person we love within reach.' },
      { time: '20:30', title: 'The first dance', text: 'The music begins, and so does the rest of our lives.' },
      { time: '21:00', title: 'Until the stars go out', text: 'Dancing, toasts and something sweet at midnight.' },
    ],
  },

  dressCode: {
    eyebrow: 'The Attire',
    title: 'Dress Code',
    style: 'Elegant Evening',
    groups: [
      { label: 'Ladies', value: 'Formal / Evening Attire', text: 'Floor-length gowns or elegant cocktail dresses.' },
      { label: 'Gentlemen', value: 'Suit / Formal Attire', text: 'Dark suits or black tie; a tie is warmly encouraged.' },
    ],
    paletteLabel: 'The palette',
    palette: [
      { name: 'Ivory', swatch: 'ivory' },
      { name: 'Black', swatch: 'black' },
      { name: 'Champagne', swatch: 'champagne' },
      { name: 'Earth Tones', swatch: 'earth' },
    ],
    note: 'The ceremony is on the lawn, so block heels are kindly recommended.',
  },

  venueSection: {
    eyebrow: 'Chapter Six',
    title: 'Where we begin forever',
    cta: 'View location',
  },

  /** Information modules. Toggle `enabled`, reorder or add; the layout adapts. */
  details: {
    eyebrow: 'Good to know',
    title: 'The Details',
    items: [
      {
        id: 'parking',
        enabled: true,
        title: 'Parking',
        lead: 'Complimentary parking is available on site.',
        text: 'Attendants will guide you from the gates to the lower lawn.',
        ornament: 'sprite-sprig-leaf',
      },
      {
        id: 'accommodation',
        enabled: true,
        title: 'Accommodation',
        lead: 'For guests travelling to the Winelands.',
        text: 'Rooms are held for us in the village. Mention {couple} when you book.',
        ornament: 'sprite-florals-dark',
      },
      {
        id: 'children',
        enabled: true,
        title: 'Children',
        lead: 'An adults-only celebration.',
        text: 'We love your little ones dearly, and hope this can be a night off for everyone.',
        ornament: 'sprite-bush-dark',
      },
      {
        id: 'gifts',
        enabled: true,
        title: 'Gifts',
        lead: 'Your presence is the greatest gift.',
        text: 'If you would like to do more, a contribution to our honeymoon would be warmly received.',
        ornament: 'sprite-twig-dark',
      },
    ],
  },

  countdown: {
    eyebrow: 'Chapter Seven',
    title: 'The Countdown',
    units: { days: 'Days', hours: 'Hours', minutes: 'Minutes', seconds: 'Seconds' },
    caption: 'until we say “I do”',
    complete: 'The celebration has begun.',
  },

  /**
   * Photographs are processed into assets/photos/ in three or fewer widths; the
   * names match js/generated/photo-sizes.js. A plain path also works.
   */
  memories: {
    eyebrow: 'Chapter Eight',
    title: 'Before the Forever',
    intro: 'One unhurried afternoon in the garden, dressed for the day to come.',
    lead: { photo: 'embrace', alt: '{first} and {second} hold each other beneath an arch of old trees, her lace veil catching the light' },
    /** Four windows in the album artwork: a photo, or a handwritten note. */
    frames: [
      { slot: 'a', photo: 'archway', alt: '{first} and {second} stand together under a garden archway' },
      { slot: 'b', note: ['Always', '{monogram}'], art: 'blossom' },
      { slot: 'c', photo: 'blossom', alt: '{second} kisses {first}’s hand among white blossom' },
      { slot: 'd', photo: 'hands', alt: 'Their joined hands, and a lace sleeve' },
    ],
    print: { photo: 'walking', alt: '{first} and {second} walk away down a garden path, softly out of focus', caption: 'Practising the walk' },
    captions: [
      { index: 'i', title: 'Under the old trees', text: 'We asked for an hour with the photographer. We stayed until the light went.' },
      { index: 'ii', title: 'Her grandmother’s lace', text: 'Sixty years old, and kept in tissue paper for exactly this.' },
      { index: 'iii', title: 'The way home', text: 'The last frame on the roll, and the one we love the most.' },
    ],
  },

  rsvp: {
    eyebrow: 'Chapter Nine',
    title: 'Will you join us?',
    intro: 'We would love to celebrate with you.',
    deadlineDaysBefore: 60,
    accept: 'Joyfully accept',
    decline: 'Regretfully decline',
    maxGuests: 4,
    dietaryOptions: ['None', 'Vegetarian', 'Vegan', 'Halal', 'Gluten-free', 'Other'],
    submit: 'Send RSVP',
    thanks: 'Thank you.',
    received: 'Your response has been received.',
    change: 'Change my response',
    /** Shown only while the RSVP runs in demo mode (see config.js). */
    demoNote: 'This is a demonstration. Nothing you enter leaves your device.',
  },

  saveTheDate: {
    title: 'Save the Date',
    actions: {
      google: 'Google Calendar',
      apple: 'Apple Calendar',
      ics: 'Calendar Event',
    },
    eventDescription: 'Ceremony at {ceremonyTime} in {ceremonySpace}, followed by dinner and dancing on {receptionSpace}. Dress code: {dress}.',
  },

  finale: {
    lines: [
      'One last thing…',
      'We have chosen each other.',
      'Now we’d love to share the beginning of forever with you.',
    ],
  },

  farewell: {
    title: 'We can’t wait to celebrate with you',
    rsvp: 'RSVP',
    details: 'View details',
    signature: 'An invitation by Arkum Interactive',
    /** Set to null for a real wedding. */
    disclaimer: 'A studio showcase. The couple, venue and date are fictional.',
  },

  /** Labels for the minimal fixed navigation, keyed by section id. */
  navigation: {
    beginning: { num: 'I', label: 'The Beginning' },
    story: { num: 'II', label: 'Their Story' },
    'next-chapter': { num: 'III', label: 'The Wedding' },
    ceremony: { num: 'IV', label: 'The Ceremony' },
    celebration: { num: 'V', label: 'The Celebration' },
    venue: { num: 'VI', label: 'The Venue' },
    countdown: { num: 'VII', label: 'The Countdown' },
    memories: { num: 'VIII', label: 'Memories' },
    rsvp: { num: 'IX', label: 'RSVP' },
    finale: { num: 'X', label: 'Forever' },
  },
};
