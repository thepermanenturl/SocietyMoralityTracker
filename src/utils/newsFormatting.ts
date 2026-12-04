/**
 * News and Dialectical Card Formatting Utilities
 * Decoupled from React views for cross-screen reuse (desktop drawers, modal dialogs, mobile sheets).
 */

import { PoliticalIdentity } from '../types/morality';

export interface CardCategoryBadge {
  label: string;
  badgeClass: string;
}

/**
 * Strips verbose prefixes, source suffixes, and sensationalist tags from card titles.
 */
export function cleanCardTitle(title: string): string {
  if (!title) return 'National Inquiry';
  let cleaned = title.trim();

  // Remove common RSS publisher suffixes: " - The Hindu", " | Indian Express", etc.
  cleaned = cleaned.replace(/\s*[-|–—:]\s*(The Hindu|The Indian Express|LiveMint|Swarajya|The Wire|NDTV|Times of India|BBC|Reuters|Firstpost|OpIndia|Caravan|Scroll).*$/i, '');

  // Remove leading tags like [r/india], [Breaking], etc.
  cleaned = cleaned.replace(/^\[.*?\]\s*/i, '');

  return cleaned.trim();
}

/**
 * Derives or extracts the single sharp combative question for an issue.
 * Questions unexamined moral axioms, governance trade-offs, or constitutional blindspots.
 */
export function getCombativeQuestion(item: any): string {
  if (!item) return 'What foundational moral trade-off is unexamined here?';

  // 1. Direct field from backend agent parser or ingestor
  if (item.combative_question && typeof item.combative_question === 'string') {
    return item.combative_question.trim();
  }

  // 2. Extracted from human impact profile
  const impact = item.human_impact_profile;
  if (impact?.combative_question) {
    return impact.combative_question.trim();
  }

  // 3. Fallback synthesis based on title keywords
  const title = (item.title || '').toLowerCase();
  if (title.includes('air') || title.includes('pollution') || title.includes('climate') || title.includes('water')) {
    return 'Can a developing society claim genuine economic progress when basic environmental survival is sacrificed for industrial expediency?';
  }
  if (title.includes('electoral') || title.includes('bond') || title.includes('donation') || title.includes('funding')) {
    return 'Can democratic governance remain genuinely accountable when institutional financial transparency is treated as discretionary?';
  }
  if (title.includes('data') || title.includes('privacy') || title.includes('surveillance') || title.includes('digital')) {
    return 'At what threshold does state surveillance under the banner of national sovereignty compromise citizen liberty?';
  }
  if (title.includes('wage') || title.includes('labor') || title.includes('worker') || title.includes('gig')) {
    return 'Does prioritizing macroeconomic competitiveness justify the systemic erosion of working-class protections?';
  }
  if (title.includes('court') || title.includes('constitution') || title.includes('bench') || title.includes('law')) {
    return 'Does judicial deference to administrative stability risk subordinating citizen constitutional safeguards?';
  }

  // 4. Default universal socratic inquiry
  return 'What foundational civic principle or constitutional duty is being quietly compromised in this development?';
}

/**
 * Returns structured badge styling based on whether the card is Verified News or Community Discourse.
 */
export function getCardCategoryBadge(item: any): CardCategoryBadge {
  const isSocial = Boolean(item.is_reddit);

  if (isSocial) {
    return {
      label: 'Community Discourse',
      badgeClass: 'bg-orange-950/60 text-orange-400 border-orange-800/60'
    };
  }

  const category = (item.category || '').toLowerCase();
  if (category.includes('climate') || category.includes('ecolog') || category.includes('disaster')) {
    return {
      label: 'Ecological Crisis',
      badgeClass: 'bg-emerald-950/60 text-emerald-400 border-emerald-800/60'
    };
  }
  if (category.includes('democrat') || category.includes('constitut') || category.includes('legal') || category.includes('court')) {
    return {
      label: 'Constitutional & Legal',
      badgeClass: 'bg-purple-950/60 text-purple-400 border-purple-800/60'
    };
  }
  if (category.includes('sovereign') || category.includes('defense') || category.includes('security')) {
    return {
      label: 'National Sovereignty',
      badgeClass: 'bg-amber-950/60 text-amber-400 border-amber-800/60'
    };
  }

  return {
    label: item.category || 'National News',
    badgeClass: 'bg-sky-950/60 text-sky-400 border-sky-800/60'
  };
}

/**
 * Categorizes news and inquiry cards into "Proud Of" vs "Disagree With" based on the user's political identity.
 */
export function categorizeNewsForIdentity(
  cards: any[], 
  identity: PoliticalIdentity | null
): { proudOf: any[]; disagreeWith: any[] } {
  if (!identity) {
    const half = Math.ceil(cards.length / 2);
    return {
      proudOf: cards.slice(0, half),
      disagreeWith: cards.slice(half)
    };
  }

  const proudOf: any[] = [];
  const disagreeWith: any[] = [];

  cards.forEach(card => {
    const id = (card.id || '').toLowerCase();
    const title = (card.title || '').toLowerCase();
    const targetDissonance = card.highest_dissonance_for || card.human_impact_profile?.highest_dissonance_for;

    if (identity === 'conservative' || identity === 'reform_conservative') {
      // Conservative / Andhbhakt / Reform Conservative:
      // Proud of: Article 370 (news-5), Triple Talaq (news-6), CAA (news-2), Women Reservation (news-8), national defense, temple, growth
      // Disagree with / Dissonant: Demonetisation critique (news-1), Electoral Bonds (news-3), Farm Laws protests (news-4), RTI dilution (news-7)
      if (id === 'news-5' || id === 'news-6' || id === 'news-2' || id === 'news-8') {
        proudOf.push(card);
      } else if (id === 'news-1' || id === 'news-3' || id === 'news-4' || id === 'news-7') {
        disagreeWith.push(card);
      } else if (targetDissonance === 'conservative') {
        disagreeWith.push(card);
      } else if (targetDissonance === 'liberal') {
        proudOf.push(card);
      } else {
        // Fallback keyword heuristic
        if (title.includes('reform') || title.includes('370') || title.includes('security') || title.includes('talaq') || title.includes('growth')) {
          proudOf.push(card);
        } else {
          disagreeWith.push(card);
        }
      }
    } else if (identity === 'liberal' || identity === 'rights_activist') {
      // Liberal / Liberal Coward:
      // Proud of: Electoral Bonds SC strike-down (news-3), Farm Laws agrarian resistance (news-4), RTI defense (news-7)
      // Disagree with / Dissonant: Article 370 (news-5), Triple Talaq criminalization (news-6), CAA (news-2), Demonetisation (news-1)
      if (id === 'news-3' || id === 'news-4' || id === 'news-7') {
        proudOf.push(card);
      } else if (id === 'news-5' || id === 'news-6' || id === 'news-2' || id === 'news-1') {
        disagreeWith.push(card);
      } else if (targetDissonance === 'liberal') {
        disagreeWith.push(card);
      } else if (targetDissonance === 'conservative') {
        proudOf.push(card);
      } else {
        if (title.includes('court') || title.includes('protest') || title.includes('transparency') || title.includes('rights') || title.includes('bond')) {
          proudOf.push(card);
        } else {
          disagreeWith.push(card);
        }
      }
    } else {
      // Apolitical Ostrich:
      // Proud of / Comforted by: High-profile positive milestones, Women's Reservation (news-8), Article 370 (news-5), Triple Talaq (news-6)
      // Disagree with / Dissonant (Apathy disrupted): Demonetisation queue deaths (news-1), Electoral Bonds bribery (news-3), Farm Laws strikes (news-4), RTI dilution (news-7)
      if (id === 'news-8' || id === 'news-5' || id === 'news-6' || id === 'news-2') {
        proudOf.push(card);
      } else if (id === 'news-1' || id === 'news-3' || id === 'news-4' || id === 'news-7') {
        disagreeWith.push(card);
      } else {
        const apathyIndex = card.apathy_disruption_index || card.human_impact_profile?.apathy_disruption_index || 50;
        if (apathyIndex >= 75) {
          disagreeWith.push(card);
        } else {
          proudOf.push(card);
        }
      }
    }
  });

  // Ensure neither section is completely empty
  if (proudOf.length === 0 && disagreeWith.length > 1) {
    proudOf.push(disagreeWith.pop());
  } else if (disagreeWith.length === 0 && proudOf.length > 1) {
    disagreeWith.push(proudOf.pop());
  }

  return { proudOf, disagreeWith };
}

/**
 * Truth Sandwich Element 1: Verified Fact
 * Extracts the verified factual anchor of the event.
 */
export function extractVerifiedFact(item: any): string {
  if (!item) return 'Official statutory or judicial development reported.';
  if (item.verified_fact && typeof item.verified_fact === 'string') {
    return item.verified_fact.trim();
  }
  const summary = item.summary || item.snippet || '';
  if (summary.length > 20) {
    // Return the first clean sentence
    const firstSentence = summary.split(/\.\s+/)[0];
    return firstSentence.endsWith('.') ? firstSentence : `${firstSentence}.`;
  }
  return `Official report documented by ${item.newsPublisher || item.source || 'verified news channels'}.`;
}

/**
 * Truth Sandwich Element 2: Framing & Tactic Warning
 * Identifies the cognitive framing or rhetorical tactic used to polarize the discourse.
 */
export function extractFramingTactic(item: any, identity?: string | null): string {
  if (!item) return 'Watch for cognitive framing: policy nuances often reduced to camp loyalty.';
  if (item.framing_tactic && typeof item.framing_tactic === 'string') {
    return item.framing_tactic.trim();
  }

  const title = (item.title || '').toLowerCase();
  const cat = (item.category || '').toLowerCase();

  if (title.includes('electoral') || title.includes('bond') || title.includes('donation')) {
    return 'Framing Alert: Partisan discourse frames this either as legitimate donor privacy or as systemic institutional corruption, bypassing campaign finance transparency.';
  }
  if (title.includes('demonet') || title.includes('cash') || title.includes('currency')) {
    return 'Framing Alert: Framed either as a decisive anti-black-money masterstroke or as reckless executive disruption of the informal cash economy.';
  }
  if (title.includes('farm') || title.includes('farmer') || title.includes('mandi')) {
    return 'Framing Alert: Often polarized as market modernization vs anti-farmer corporate monopoly, obscuring ground-level price risk mechanisms.';
  }
  if (title.includes('370') || title.includes('kashmir')) {
    return 'Framing Alert: Polarized as historic civilizational integration vs procedural suspension of regional democratic consultation.';
  }
  if (title.includes('talaq') || title.includes('waqf') || title.includes('civil code')) {
    return 'Framing Alert: Framed between gender justice reform and majoritarian interference in minority personal autonomy.';
  }
  if (title.includes('air') || title.includes('pollution') || title.includes('climate')) {
    return 'Framing Alert: Polarized into seasonal farmer-blame vs municipal negligence, sidestepping industrial emission caps and public transit infrastructure.';
  }

  if (cat.includes('constitut') || cat.includes('legal')) {
    return 'Framing Alert: Legal rulings often framed through executive power vs judicial overreach rather than constitutional safeguards.';
  }

  return 'Framing Alert: Note the narrative spin—substantive policy tradeoffs are frequently reduced to binary camp loyalty.';
}

/**
 * Truth Sandwich Element 3: Axiomatic Tension
 * Returns the foundational moral axiom trade-off at the core of the issue.
 */
export function extractAxiomaticTension(item: any): string {
  const q = getCombativeQuestion(item);
  return q;
}

/**
 * Generates nuanced, clickable quick-reply stance chips representing authentic perspectives.
 * Enables fast interaction while preserving free-text typing.
 */
export function getStanceQuickReplyChips(
  item: any,
  identity: PoliticalIdentity | null,
  stance: 'proud' | 'disagree' | null
): string[] {
  const title = (item?.title || '').toLowerCase();
  const id = (item?.id || '').toLowerCase();

  // 1. Issue-specific chips for famous Indian civic debates
  if (id.includes('news-3') || title.includes('electoral') || title.includes('bond')) {
    if (stance === 'proud') {
      return [
        "The Supreme Court verdict restored constitutional accountability and transparency (E1).",
        "How can voters make an informed democratic choice without knowing who funds candidates?",
        "Anonymous donations enabled quid-pro-quo contracts without public audit."
      ];
    } else {
      return [
        "Donor privacy protects corporate contributors from political retaliation by rival parties.",
        "Without banking channels, political funding will simply revert to untraceable black cash.",
        "How do other democracies protect corporate donor confidentiality while preventing graft?"
      ];
    }
  }

  if (id.includes('news-1') || title.includes('demonet')) {
    if (stance === 'proud') {
      return [
        "It decisively expanded digital payments and formalized the banking system.",
        "A drastic shock was essential to disrupt fake currency networks and terror financing.",
        "The long-term tax compliance gains outweigh the transient cash transition friction."
      ];
    } else {
      return [
        "It decimated informal daily wage workers and small MSMEs without recovering black money.",
        "Over 99% of currency returned to banks—was the acute human suffering justified?",
        "Can a macroeconomic experiment be moral if millions of unbanked citizens pay the price?"
      ];
    }
  }

  if (id.includes('news-5') || title.includes('370')) {
    if (stance === 'proud') {
      return [
        "One nation, one constitution: complete legal integration was long overdue.",
        "It unlocked central welfare schemes and commercial investment for the region's youth.",
        "Security and anti-terror operations have seen measurable stabilization since 2019."
      ];
    } else {
      return [
        "Bypassing the state assembly set a dangerous constitutional precedent for Indian federalism.",
        "Protracted communication blackouts infringed on the basic civic liberty of residents.",
        "Can integration endure without winning the voluntary emotional consent of local citizens?"
      ];
    }
  }

  if (id.includes('news-4') || title.includes('farm')) {
    if (stance === 'proud') {
      return [
        "Agrarian resistance proved that democratic protest can still check centralized executive power.",
        "Farmers feared corporate cartelization without guaranteed MSP safety nets.",
        "Meaningful agrarian reform must be built on farmer consensus, not hurried ordinances."
      ];
    } else {
      return [
        "APMC middlemen monopsonies will keep trapping small farmers in debt without open markets.",
        "The repeal set back critical agricultural capital investment and cold storage modernization.",
        "How can Indian agriculture ever modernize if all market liberalization is protested away?"
      ];
    }
  }

  // 2. Persona-calibrated default chips
  if (identity === 'conservative') {
    if (stance === 'proud') {
      return [
        "Decisive executive leadership was required to cut through decades of policy paralysis.",
        "National security and sovereignty must take precedence over procedural hesitations.",
        "What unintended economic or cultural trade-offs is my camp underestimating here?"
      ];
    } else {
      return [
        "Opposition criticism is driven by political obstructionism rather than genuine welfare.",
        "Is there a legitimate grass-roots livelihood concern here that deserves addressing?",
        "How can governance balance civilizational heritage with inclusive civic rights?"
      ];
    }
  }

  if (identity === 'liberal') {
    if (stance === 'proud') {
      return [
        "Constitutional safeguards and minority protections cannot be traded for expediency.",
        "Institutional checks, RTI transparency, and court oversight must remain sacrosanct.",
        "How can progressive policy better account for ground administrative feasibility?"
      ];
    } else {
      return [
        "Does this policy disproportionately marginalize unrepresented working-class communities?",
        "Was this reform enacted through consultative federalism or centralized decree?",
        "What legitimate governance problem was the executive trying to solve here?"
      ];
    }
  }

  // Apolitical / Centrist default chips
  return [
    "How does this policy mechanically affect public healthcare, jobs, and the cost of living?",
    "Step-by-step, how does this decision impact ordinary citizens on the ground?",
    "What underlying moral trade-off between freedom and order is at stake here?"
  ];
}

/**
 * Formats a clean preloaded chat inquiry prompt based on the chosen civic lens and stance.
 * Uses Explanatory Depth & Socratic Inquiry rather than combative polarization.
 */
export function buildChatInquiryPrompt(
  displayTitle: string, 
  combativeQ: string, 
  userLens: PoliticalIdentity | null,
  stanceType: 'proud' | 'disagree' = 'proud'
): string {
  const lensLabel = 
    userLens === 'conservative' ? 'Andhbhakt / Majoritarian Lens' :
    userLens === 'reform_conservative' ? 'Fence-Sitting Elitist / Pragmatic Reformer Lens' :
    userLens === 'liberal' ? 'Liberal Coward / Armchair Constitutionalist Lens' :
    userLens === 'rights_activist' ? 'Urban Naxal / Grassroots Subversive Lens' :
    'Apolitical Ostrich / Privileged Fence-Sitter Lens';

  if (stanceType === 'proud') {
    return `Topic: "${displayTitle}"\n\nCore Inquiry: "${combativeQ}"\n\nStance: I view this through the ${lensLabel} and celebrate this development.\n\nSocratic Dialectical Guide: Walk me through the causal mechanisms and unseen trade-offs. Step-by-step, how does this policy operate on the ground, which foundational moral axioms (from A1-A6, D1-D8, E1-E12) are under tension, and what valid perspectives am I overlooking?`;
  } else {
    return `Topic: "${displayTitle}"\n\nCore Inquiry: "${combativeQ}"\n\nStance: I view this through the ${lensLabel} and oppose / dismiss this issue.\n\nSocratic Dialectical Guide: Walk me through the causal mechanisms and moral reasoning. Step-by-step, what foundational ethical axioms or constitutional duties justify this stance, what legitimate human suffering or governance need is at stake, and where might my dismissal have blindspots?`;
  }
}

/**
 * Ensures an explicit, human-readable calendar date is ALWAYS present on every news card.
 * Extracts from date, published_at, pubDate, timestamp, created_utc, isoDate, etc.
 * Never displays empty text or obscure unformatted timestamps.
 */
export function formatNewsDate(item: any): string {
  if (!item) return '📅 Today';

  const raw = item.date || item.published_at || item.pubDate || item.publishedDate || item.timestamp || item.created_utc || item.isoDate;

  if (raw) {
    if (typeof raw === 'number') {
      const ms = raw > 1e11 ? raw : raw * 1000;
      const d = new Date(ms);
      if (!isNaN(d.getTime())) {
        return `📅 ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
      }
    }
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      // Already formatted ranges e.g. "Nov 2016 – 2023" or "2018 – February 2024"
      if (/^[A-Za-z]{3,9}\s+\d{4}/.test(trimmed) || /^\d{4}\s*[–-]\s*/.test(trimmed)) {
        return `📅 ${trimmed}`;
      }
      const parsed = Date.parse(trimmed);
      if (!isNaN(parsed)) {
        const d = new Date(parsed);
        return `📅 ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
      }
      if (trimmed.length > 0 && trimmed.toLowerCase() !== 'active discussion') {
        return `📅 ${trimmed}`;
      }
    }
  }

  // Consistent fallback: today's calendar date
  return `📅 ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
}
