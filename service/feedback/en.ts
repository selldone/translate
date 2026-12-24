/*
 * Copyright (c) 2023. Selldone® Business OS™
 *
 * Author: M.Pajuhaan
 * Web: https://selldone.com
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *
 * All rights reserved. In the weave of time, where traditions and innovations intermingle, this content was crafted.
 * From the essence of thought, through the corridors of creativity, each word, and sentiment has been molded.
 * Not just to exist, but to inspire. Like an artist's stroke or a sculptor's chisel, every nuance is deliberate.
 * Our journey is not just about reaching a destination, but about creating a masterpiece.
 * Tread carefully, for you're treading on dreams.
 */

export default {
  /** @see FeedbackPopup **/
  feedback: {
    region: "Your opinion of Selldone",
    question: "How likely are you to recommend Selldone to a friend?",
    lowest: "Not at all",
    highest: "Definitely",
    out_of: "{score} out of 10",
    no_score: "?",
    change: "Change score",
    more: "Anything else? (optional)",
    skip: "Skip",
    send: "Send",

    // Score 0 to 6
    low: {
      question: "What should we fix first?",
      reasons: [
        "Hard to use",
        "A feature is missing",
        "Something is broken",
        "It’s slow",
        "Price",
        "I need help setting up",
      ],
      thanks: "Thanks for telling us",
      next: "If you need a hand now, start here.",
      community: "Ask in the Selldone community",
      setup: "Let our team set up your shop",
    },
    // Score 7 and 8
    mid: {
      question: "What would make it a 10?",
      reasons: [
        "Easier to use",
        "More features",
        "Faster",
        "Better price",
        "More guides",
      ],
      thanks: "Thank you",
      next: "If you have an idea that would help, share it in the community.",
      community: "Share an idea",
    },
    // Score 9 and 10
    high: {
      question: "What do you like most?",
      reasons: ["Easy to use", "Features", "Design", "Price", "Support"],
      thanks: "Thank you!",
      next: "Happy to have you with us. See what’s new here.",
      x: "Selldone on X",
      linkedin: "Selldone on LinkedIn",
    },
  },
};
