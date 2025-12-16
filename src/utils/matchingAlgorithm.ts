import { Activity, UserInfo } from '../App';
import { PARENT_DATABASE, ParentEntry, getParentsByArea } from '../data/carpoolData';

export interface CarpoolMatch {
  id: string;
  yourActivity: Activity;
  matchedParent: {
    name: string;
    phone: string;
    address: string;
    childName: string;
    activityLocation: string;
    activityTime: string;
    day: string;
  };
  distance: number;
  matchScore: number;
  criteria: string[];
}

// Convert 12-hour time to minutes since midnight for comparison
function timeToMinutes(timeStr: string): number {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (!match) {
    // Handle 24-hour format (HH:MM)
    const [hours, mins] = timeStr.split(':').map(Number);
    return hours * 60 + mins;
  }
  
  let hours = parseInt(match[1]);
  const minutes = parseInt(match[2]);
  const period = match[3].toUpperCase();
  
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  
  return hours * 60 + minutes;
}

// Convert 24-hour time (HH:MM) to 12-hour format
function formatTime24to12(time24: string): string {
  const [hours, mins] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${mins.toString().padStart(2, '0')} ${period}`;
}

// Check if times are close (within 30 minutes of each other or overlapping)
function timesAreClose(time1: string, duration1: number, time2Start: string, time2End: string): boolean {
  const start1 = timeToMinutes(time1.includes('AM') || time1.includes('PM') ? time1 : formatTime24to12(time1));
  const end1 = start1 + duration1;
  const start2 = timeToMinutes(time2Start);
  const end2 = timeToMinutes(time2End);
  
  // Check for overlap or within 30 minutes
  const gap = Math.min(
    Math.abs(start1 - end2),
    Math.abs(start2 - end1),
    Math.abs(start1 - start2),
    Math.abs(end1 - end2)
  );
  
  return gap <= 30 || (start1 < end2 && end1 > start2);
}

// Calculate estimated distance between addresses (simplified)
// Uses zip code and street number heuristics
function estimateDistance(addr1: string, addr2: string): number {
  // Extract zip codes
  const zip1Match = addr1.match(/\d{5}/);
  const zip2Match = addr2.match(/\d{5}/);
  
  if (zip1Match && zip2Match) {
    const zip1 = parseInt(zip1Match[0]);
    const zip2 = parseInt(zip2Match[0]);
    
    // Same zip code = very close
    if (zip1 === zip2) {
      return Math.random() * 2 + 0.5; // 0.5-2.5 miles
    }
    
    // Nearby zip codes (San Ramon/Dublin/Pleasanton/Danville area)
    const nearbyZips = [94568, 94582, 94583, 94588, 94526, 94507];
    if (nearbyZips.includes(zip1) && nearbyZips.includes(zip2)) {
      return Math.random() * 6 + 2; // 2-8 miles
    }
  }
  
  // Default distance
  return Math.random() * 10 + 3; // 3-13 miles
}

// Normalize activity type for comparison
function normalizeActivityType(activity: string): string {
  const normalized = activity.toLowerCase().trim();
  
  // Map common variations
  const mappings: { [key: string]: string[] } = {
    'gymnastics': ['gymnastics', 'gym', 'tumbling'],
    'dance': ['dance', 'ballet', 'cheer', 'studio 925'],
    'soccer': ['soccer', 'football', 'futbol'],
    'swimming': ['swim', 'swimming', 'aquatic', 'pool'],
    'music': ['music', 'piano', 'violin', 'guitar', 'little stars'],
    'coding': ['coding', 'programming', 'robotics', 'stem', 'nextgen'],
    'martial arts': ['martial', 'karate', 'taekwondo', 'judo', 'zen', 'dojo'],
    'tennis': ['tennis', 'racket', 'canyon view tennis'],
    'theater': ['theater', 'theatre', 'drama', 'acting', 'danville youth'],
    'tutoring': ['tutoring', 'tutor', 'academic', 'bright minds'],
    'basketball': ['basketball', 'hoops', 'thunder hoops'],
    'skating': ['skating', 'ice', 'rink', 'pleasanton skating'],
    'library': ['library', 'reading', 'books', 'san ramon library']
  };
  
  for (const [category, keywords] of Object.entries(mappings)) {
    if (keywords.some(kw => normalized.includes(kw))) {
      return category;
    }
  }
  
  return normalized;
}

// Check if activity venues are similar
function venuesAreSimilar(venue1: string, venue2: string): boolean {
  const v1 = venue1.toLowerCase();
  const v2 = venue2.toLowerCase();
  
  // Direct match
  if (v1.includes(v2) || v2.includes(v1)) return true;
  
  // Check for same category
  const category1 = normalizeActivityType(v1);
  const category2 = normalizeActivityType(v2);
  
  return category1 === category2;
}

// Main matching function
export function generateMatches(activities: Activity[], userInfo: UserInfo): CarpoolMatch[] {
  const matches: CarpoolMatch[] = [];
  
  // Get parents from the selected area
  const areaParents = userInfo.area ? getParentsByArea(userInfo.area) : PARENT_DATABASE;
  
  activities.forEach((activity) => {
    const activityCategory = normalizeActivityType(activity.activityType);
    
    // Find matching parents
    const potentialMatches: Array<{ parent: ParentEntry; score: number; criteria: string[] }> = [];
    
    areaParents.forEach((parent) => {
      const criteria: string[] = [];
      let score = 0;
      
      // Check same day (highest priority)
      if (parent.dayOfWeek.toLowerCase() === activity.day.toLowerCase()) {
        score += 40;
        criteria.push(`Same day (${activity.day})`);
      }
      
      // Check similar activity type/venue
      const parentCategory = normalizeActivityType(parent.activityVenue);
      if (activityCategory === parentCategory) {
        score += 30;
        criteria.push(`Same activity type`);
      } else if (venuesAreSimilar(activity.activityType, parent.activityVenue)) {
        score += 20;
        criteria.push(`Similar activity`);
      }
      
      // Check time proximity
      if (timesAreClose(activity.startTime, activity.duration, parent.startTime, parent.endTime)) {
        score += 25;
        criteria.push(`Compatible times`);
      }
      
      // Check location proximity (same venue name in activity)
      if (activity.location.toLowerCase().includes(parent.activityVenue.toLowerCase().split(' ')[0]) ||
          parent.activityAddress.toLowerCase().includes(activity.location.toLowerCase().split(',')[0].toLowerCase())) {
        score += 35;
        criteria.push(`Same venue`);
      }
      
      // Only include if there's at least one matching criterion and reasonable score
      if (score >= 40 && criteria.length > 0) {
        potentialMatches.push({ parent, score, criteria });
      }
    });
    
    // Sort by score and take top 3 matches only
    potentialMatches.sort((a, b) => b.score - a.score);
    const topMatches = potentialMatches.slice(0, 3);
    
    topMatches.forEach((match, index) => {
      const parent = match.parent;
      const distance = estimateDistance(userInfo.address || '', parent.homeAddress);
      
      // Add "Nearby" criterion if distance is small
      const allCriteria = [...match.criteria];
      if (distance <= 5) {
        allCriteria.push('Nearby');
      }
      
      const carpoolMatch: CarpoolMatch = {
        id: `${activity.id}-${parent.id}-${index}`,
        yourActivity: activity,
        matchedParent: {
          name: parent.parentName,
          phone: parent.phone,
          address: parent.homeAddress,
          childName: parent.kidName,
          activityLocation: parent.activityAddress,
          activityTime: `${parent.startTime} - ${parent.endTime}`,
          day: parent.dayOfWeek
        },
        distance: +distance.toFixed(1),
        matchScore: match.score,
        criteria: allCriteria
      };
      
      matches.push(carpoolMatch);
    });
  });
  
  // Sort all matches by score then distance
  return matches.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return a.distance - b.distance;
  });
}

// Get activity suggestions based on database
export function getActivitySuggestions(): string[] {
  const venues = new Set<string>();
  PARENT_DATABASE.forEach(p => {
    venues.add(p.activityVenue);
  });
  return Array.from(venues).sort();
}

// Get day counts for activities
export function getDayCounts(): { [key: string]: number } {
  const counts: { [key: string]: number } = {};
  PARENT_DATABASE.forEach(p => {
    counts[p.dayOfWeek] = (counts[p.dayOfWeek] || 0) + 1;
  });
  return counts;
}
