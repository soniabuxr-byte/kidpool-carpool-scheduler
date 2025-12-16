import { MapPin, Calendar, Clock, Phone, Home, Star, Info } from 'lucide-react';
import { CarpoolMatch } from '../utils/matchingAlgorithm';

interface MatchCardProps {
  match: CarpoolMatch;
  userAddress: string;
}

// Get match quality label and description
function getMatchQuality(score: number): { label: string; color: string; description: string } {
  if (score >= 80) return { 
    label: 'Excellent Match', 
    color: '#4ade80',
    description: 'This parent shares multiple key factors with your schedule!'
  };
  if (score >= 60) return { 
    label: 'Great Match', 
    color: '#fbbf24',
    description: 'Strong overlap in schedule and activity type.'
  };
  if (score >= 40) return { 
    label: 'Good Match', 
    color: '#fb923c',
    description: 'Compatible schedules for potential carpooling.'
  };
  return { 
    label: 'Potential Match', 
    color: '#94a3b8',
    description: 'Some scheduling overlap detected.'
  };
}

// Generate detailed explanation for each criterion
function getExplanation(criterion: string, match: CarpoolMatch): string {
  const criterionLower = criterion.toLowerCase();
  
  if (criterionLower.includes('same day')) {
    return `Both kids have activities on ${match.matchedParent.day}, making it easy to coordinate rides.`;
  }
  if (criterionLower.includes('same activity type') || criterionLower.includes('similar activity')) {
    return `Both children are involved in similar activities, so they may attend the same or nearby venues.`;
  }
  if (criterionLower.includes('compatible time')) {
    return `Activity times overlap or are within 30 minutes of each other, allowing for efficient pickup/dropoff coordination.`;
  }
  if (criterionLower.includes('same venue')) {
    return `Both kids attend the same activity venue - perfect for carpooling together!`;
  }
  if (criterionLower.includes('nearby')) {
    return `This family lives close by (${match.distance} miles), reducing travel time for pickups.`;
  }
  
  return criterion;
}

export function MatchCard({ match, userAddress }: MatchCardProps) {
  const quality = getMatchQuality(match.matchScore || 50);
  
  return (
    <div className="bg-gradient-to-r from-[#f87171] via-[#fb923c] to-[#fbbf24] rounded-xl p-1">
      <div className="bg-[#1a2942] rounded-lg p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🤝</span>
            <div>
              <span 
                className="font-medium text-lg"
                style={{ color: quality.color }}
              >
                {quality.label}
              </span>
              {match.matchScore && match.matchScore >= 60 && (
                <Star size={16} className="inline-block ml-2 text-yellow-400 fill-yellow-400" />
              )}
            </div>
          </div>
          <div className="bg-black text-white px-4 py-2 rounded-full text-sm flex items-center gap-2">
            <span>🚗</span>
            <span>{match.distance} mi away</span>
          </div>
        </div>

        {/* Quality Description */}
        <p className="text-gray-400 text-sm mb-6 italic">
          {quality.description}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Your Child's Activity */}
          <div className="bg-[#0f1d33] rounded-lg p-4">
            <div className="text-gray-400 text-xs mb-3 flex items-center gap-2 uppercase tracking-wide">
              <span>👧</span>
              <span>Your Child's Activity</span>
            </div>
            
            <h3 className="mb-3 text-white font-medium">{match.yourActivity.childName}</h3>
            
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-start gap-2">
                <span className="text-[#5cc5d4]">🎯</span>
                <span>{match.yourActivity.activityType}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-xs">{match.yourActivity.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-blue-400" />
                <span>{match.yourActivity.day}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-green-400" />
                <span>{match.yourActivity.startTime}</span>
              </div>
            </div>
          </div>

          {/* Matched Parent */}
          <div className="bg-[#0f1d33] rounded-lg p-4">
            <div className="text-gray-400 text-xs mb-3 flex items-center gap-2 uppercase tracking-wide">
              <span>🚗</span>
              <span>Matched Parent</span>
            </div>
            
            <h3 className="text-[#5cc5d4] mb-3 font-medium">{match.matchedParent.name}</h3>
            
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <span>👦</span>
                <span>Child: <span className="text-white">{match.matchedParent.childName}</span></span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                <span className="text-xs">{match.matchedParent.activityLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-blue-400" />
                <span>{match.matchedParent.day}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-green-400" />
                <span>{match.matchedParent.activityTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-4 bg-[#0f1d33] rounded-lg p-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="text-gray-400 text-xs mb-1 flex items-center gap-2">
                <Phone size={12} />
                <span>CONTACT PHONE</span>
              </div>
              <a 
                href={`tel:${match.matchedParent.phone}`}
                className="text-[#5cc5d4] hover:underline font-medium"
              >
                {match.matchedParent.phone}
              </a>
            </div>
            
            <div>
              <div className="text-gray-400 text-xs mb-1 flex items-center gap-2">
                <Home size={12} />
                <span>HOME ADDRESS</span>
              </div>
              <div className="text-gray-300 text-sm">{match.matchedParent.address}</div>
            </div>
          </div>
        </div>

        {/* Why This Match - Detailed Explanations */}
        <div className="mt-6 pt-6 border-t border-[#2a3f5f]">
          <div className="flex items-center gap-2 text-white mb-4">
            <Info size={16} className="text-[#5cc5d4]" />
            <span className="font-medium">Why we recommend this match:</span>
          </div>
          
          <div className="space-y-3">
            {match.criteria.map((criterion, index) => (
              <div key={index} className="bg-[#0f1d33] rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#4ade80]/20 flex items-center justify-center">
                    <span className="text-[#4ade80] text-sm">✓</span>
                  </div>
                  <div>
                    <div className="text-[#4ade80] font-medium text-sm mb-1">
                      {criterion}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {getExplanation(criterion, match)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
