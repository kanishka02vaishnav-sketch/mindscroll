import phantomBuzzImage from "./phantom-buzz.jpg";
import fomoImage from "./fomo.jpg";
import noPhoneImage from "./no-phone-panic.jpg";
import phubbedImage from "./phubbed.jpg";
import sleepImage from "./screen-sleep.jpg";
import halfThereImage from "./half-there.jpg";
import pingImage from "./ping-thread.jpg";
import memoryImage from "./memory-read.jpg";
import multitaskImage from "./multitask.jpg";
import nightScrollImage from "./night-scroll.jpg";
import predictionImage from "./prediction-error.jpg";
import badFeelingImage from "./bad-feeling.jpg";
import streakImage from "./streak.jpg";
import attentionResidueImage from "./attention-residue.jpg";
import momentYouReturnImage from "./moment-you-return.jpg";
export const todaysMoments = [
  {
    id: "phantom-buzz",
    title: "The phantom buzz",
    scene: "You feel your phone vibrate. You check. Nothing happened.",
    recognition:
      "This experience is surprisingly common across different age groups and patterns of phone use.",
    image: phantomBuzzImage,
    evidence: {
      researchersFound:
        "Early studies found that many frequent phone users reported experiencing phantom vibrations, while later studies found lower rates across different populations. The exact prevalence varies, but the phenomenon has been repeatedly observed.",
      whatThisMeans:
        "This may be less about a phone malfunction and more about how strongly our attention becomes tuned to expected notifications.",
      citation:
        "Drouin, M., Kaiser, D. H., & Miller, D. A. (2012). Computers in Human Behavior."
    }
  },

  {
    id: "fomo",
    title: "The dread of missing out",
    scene:
      "You open Instagram for a minute, and suddenly everyone else seems to be living a life that's moving faster than yours.",
    recognition:
      "This feeling has a name, and it's far more common than it feels in the moment.",
    image: fomoImage,
    evidence: {
      researchersFound:
        "Researchers found that people who experienced higher fear of missing out tended to check social media more frequently, including soon after waking and before sleep.",
      whatThisMeans:
        "The urge to check may be driven as much by uncertainty and comparison as by the content itself.",
      citation:
        "Przybylski, A. K., Murayama, K., DeHaan, C. R., & Gladwell, V. (2013). Computers in Human Behavior."
    }
  },
  {
  id: "no-phone-panic",
  title: "The no-phone panic",
  scene:
    "You pat your pocket. Empty. For a second, your stomach drops harder than the moment calls for.",
  recognition:
    "That sudden wave of urgency is something many phone users report experiencing.",
  image: noPhoneImage,
  evidence: {
    researchersFound:
      "Researchers identified a pattern of anxiety related to being without a phone, including fears of losing connection, information, and communication.",
    whatThisMeans:
      "The reaction may reflect how deeply phones have become woven into everyday security and social connection.",
    citation:
      "Yildirim, C., & Correia, A.-P. (2015). Computers in Human Behavior."
  }
},
{
  id: "phubbed",
  title: "Phubbed mid-sentence",
  scene:
    "You're halfway through a story. Their eyes flick to the screen. You keep talking, but slower now.",
  recognition:
    "Sometimes a conversation changes before anyone says a word.",
  image: phubbedImage,
  evidence: {
    researchersFound:
      "Studies found that phone-related interruptions in close relationships were associated with greater conflict and lower relationship satisfaction.",
    whatThisMeans:
      "The phone may matter less than the feeling of being briefly replaced by it.",
    citation:
      "Roberts, J. A., & David, M. E. (2016). Computers in Human Behavior."
  }
},
{
  id: "screen-sleep",
  title: "The screen that steals sleep",
  scene:
    "One more chapter, one more scroll. You finally put the phone down, and your body still hasn't caught up.",
  recognition:
    "Many people notice that the hardest part of sleeping begins after the screen is gone.",
  image: sleepImage,
  evidence: {
    researchersFound:
      "In a controlled sleep-lab study, evening exposure to a light-emitting screen delayed melatonin release and reduced next-morning alertness.",
    whatThisMeans:
      "The screen may affect not only when you fall asleep, but how rested you feel the next day.",
    citation:
      "Chang, A.-M., Aeschbach, D., Duffy, J. F., & Czeisler, C. A. (2015). PNAS."
  }
},
{
  id: "half-there",
  title: "Half-there",
  scene:
    "Your phone is face-down on the table, silent and untouched. Somehow part of your attention never left it.",
  recognition:
    "Attention can be divided even when nothing is happening on the screen.",
  image: halfThereImage,
  evidence: {
    researchersFound:
      "Researchers found that people sometimes performed worse on attention tasks when their own phone was merely present nearby.",
    whatThisMeans:
      "The phone can become a mental reference point, not just a physical object.",
    citation:
      "Ward, A. F., Duke, K., Gneezy, A., & Bos, M. W. (2017). Journal of the Association for Consumer Research."
  }
},
{
  id: "ping-thread",
  title: "The ping that breaks the thread",
  scene:
    "A notification appears. You don't even open it. But the sentence you were reading has disappeared.",
  recognition:
    "Sometimes attention breaks before behavior changes.",
  image: pingImage,
  evidence: {
    researchersFound:
      "Receiving a phone notification was enough to disrupt performance on a sustained-attention task, even without interacting with the phone.",
    whatThisMeans:
      "The interruption may begin with the alert itself, not with the decision to check it.",
    citation:
      "Stothart, C., Mitchum, A., & Yehnert, C. (2015). Journal of Experimental Psychology: Human Perception and Performance."
  }
},
{
  id: "memory-read",
  title: "Why you can't remember where you read it",
  scene:
    "You know you read the answer somewhere this morning. You have no idea what it said.",
  recognition:
    "The information felt familiar, but it never fully stayed with you.",
  image: memoryImage,
  evidence: {
    researchersFound:
      "When people expected information to remain accessible later, they remembered the content less and the location more.",
    whatThisMeans:
      "Memory may adapt to a world where our devices store what we don't have to.",
    citation:
      "Sparrow, B., Liu, J., & Wegner, D. M. (2011). Science."
  }
},
{
  id: "multitask",
  title: "The myth of doing two things at once",
  scene:
    "You're half-watching a show while replying to messages. Later you can't recall a single scene.",
  recognition:
    "It often feels like multitasking, even when attention is constantly switching.",
  image: multitaskImage,
  evidence: {
    researchersFound:
      "Switching between tasks creates measurable cognitive costs, and those costs do not disappear with practice.",
    whatThisMeans:
      "The brain is often switching rapidly, not processing both things equally well.",
    citation:
      "Rubinstein, J. S., Meyer, D. E., & Evans, J. E. (2001). Journal of Experimental Psychology: Human Perception and Performance."
  }
},
{
  id: "night-scroll",
  title: "The nine PM scroll that wasn't the plan",
  scene:
    "You opened your phone for a minute on the way home. The city became night before you noticed.",
  recognition:
    "Time rarely announces that it's disappearing. It simply becomes later than you expected.",
  image: nightScrollImage,
  evidence: {
    researchersFound:
      "Researchers identified bedtime procrastination as a distinct pattern linked to lower self-control and poorer sleep quality.",
    whatThisMeans:
      "The feeling is often less about sleep itself and more about losing track of time during moments that were never meant to last.",
    citation:
      "Kroese, F. M., De Ridder, D. T. D., Evers, C., & Adriaanse, M. A. (2014). Frontiers in Psychology."
  }
},
{
  id: "prediction-error",
  title: "The brain's prediction error",
  scene:
    "You check your inbox again. Before you even open it, part of you expects that this might be the email.",
  recognition:
    "Anticipation often arrives before the reward itself.",
  image: predictionImage,
  evidence: {
    researchersFound:
      "Dopamine systems respond strongly to unexpected rewards and to cues that predict rewards may be coming.",
    whatThisMeans:
      "When an outcome is uncertain, the brain keeps returning to the possibility that the reward could arrive this time.",
    citation:
      "Schultz, W., Dayan, P., & Montague, P. R. (1997). Science."
  }
},
{
  id: "bad-feeling",
  title: "Reaching for the phone after the bad feeling",
  scene:
  "Something stings, and you are looking for relief before you have had time to understand what happened.",
  recognition:
    "The reach can happen before the emotion becomes fully conscious.",
  image: badFeelingImage,
  evidence: {
    researchersFound:
      "People with more depressive symptoms and greater difficulty regulating emotions tended to use their phones more across a week of real-world tracking.",
    whatThisMeans:
      "The phone may become a fast way to move away from discomfort, not just toward entertainment.",
    citation:
      "Elhai, J. D., Rozgonjuk, D., Alghraibeh, A. M., & Yang, H. (2019). Personality and Individual Differences."
  }
},
{
  id: "streak",
  title: "The streak you're afraid to break",
  scene:
    "It's almost midnight. You do the smallest possible thing, not because you wanted to, but because you couldn't bear to let the chain end.",
  recognition:
    "Sometimes the fear of losing progress becomes stronger than the reason you started.",
  image: streakImage,
  evidence: {
    researchersFound:
      "Behavioral economics research shows that people often work harder to avoid losses than to achieve equivalent gains.",
    whatThisMeans:
      "A streak can become emotionally valuable because breaking it feels like losing something you already own.",
    citation:
      "Kahneman, D., & Tversky, A. (1979). Econometrica."
  }
},
{
  id: "attention-residue",
  title: "The attention residue",
  scene:
    "You close one tab, open another, answer a message, and return to your work. Something still feels unfinished.",
  recognition:
    "Part of your attention is still somewhere else.",
  image: attentionResidueImage,
  evidence: {
    researchersFound:
      "Researchers found that after switching from one unfinished task to another, part of our attention can remain attached to the previous task.",
    whatThisMeans:
      "Many small interruptions can leave behind traces of unfinished attention, making it harder to fully engage with what's in front of us.",
    citation:
      "Leroy, S. (2009). Why Is It So Hard to Do My Work? The Challenge of Attention Residue When Switching Between Work Tasks. Organization Science."
  }
},
{
  id: "moment-you-return",
  title: "The moment you return",
  scene:
    "For a moment, you stop trying to fix yourself and simply stay with yourself.",
  recognition:
    "Sometimes the nervous system settles when it feels safe enough to stop searching.",
  image: momentYouReturnImage,
  evidence: {
    researchersFound:
      "Self-compassion practices, including gentle self-soothing gestures such as placing a hand on the heart or a supportive self-embrace, have been associated with better emotional regulation and greater psychological well-being.",
    whatThisMeans:
      "The goal is not to become someone who never gets distracted. The goal is to become someone who can return to themselves with kindness.",
    citation:
      "Neff, K. D. (2003). Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself. Self and Identity."
  }
}
];