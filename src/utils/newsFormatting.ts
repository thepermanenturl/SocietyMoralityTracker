/**
 * News and Dialectical Card Formatting Utilities
 * Decoupled from React views for cross-screen reuse (desktop drawers, modal dialogs, mobile sheets).
 */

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
 * Formats a clean preloaded chat inquiry prompt based on the chosen civic lens.
 */
export function buildChatInquiryPrompt(displayTitle: string, combativeQ: string, userLens: 'liberal' | 'conservative' | 'apolitical'): string {
  const lensLabel = 
    userLens === 'conservative' ? 'Sovereignty & Governance Lens' :
    userLens === 'liberal' ? 'Civil Liberties & Progressive Lens' : 'Civic Welfare & Independent Lens';

  return `Let's analyze: "${displayTitle}".\n\nCore Inquiry: "${combativeQ}"\n\nExamining through the ${lensLabel}: what foundational moral axioms and constitutional principles are compromised or in dispute?`;
}
