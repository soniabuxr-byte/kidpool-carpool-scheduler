import { X, MapPin, Calendar, Clock, Timer, Search } from 'lucide-react';
import { Activity } from '../App';
import { useState } from 'react';
import { MatchCard } from './MatchCard';
import { CarpoolMap } from './CarpoolMap';
import { generateMatches, CarpoolMatch } from '../utils/matchingAlgorithm';

interface ActivityModalProps {
  activity: Activity;
  onClose: () => void;
  userInfo: { area: string; address: string };
}

// Format time from 24h to 12h
function formatTime(time24: string): string {
  if (!time24) return '';
  const [hours, mins] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours % 12 || 12;
  return `${displayHour}:${mins.toString().padStart(2, '0')} ${period}`;
}

export function ActivityModal({ activity, onClose, userInfo }: ActivityModalProps) {
  const [matches, setMatches] = useState<CarpoolMatch[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const handleFindMatch = () => {
    setIsSearching(true);
    // Simulate search delay for better UX
    setTimeout(() => {
      const foundMatches = generateMatches([activity], userInfo);
      setMatches(foundMatches);
      setHasSearched(true);
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a2942] rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#1a2942] border-b border-[#2a3f5f] px-6 py-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚽</span>
            <h2 className="text-white font-medium">Activity Added!</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Activity Card */}
        <div className="p-6">
          <div className="bg-[#0f1d33] border-l-4 border-[#5cc5d4] rounded-lg p-6 mb-6">
            <h3 className="mb-4 text-white text-lg">
              {activity.childName} - {activity.activityType}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">LOCATION</div>
                  <div>{activity.location}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar size={18} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">DAY</div>
                  <div>{activity.day}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">START TIME</div>
                  <div>{formatTime(activity.startTime)}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Timer size={18} className="text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-gray-400 text-xs mb-1">DURATION</div>
                  <div>{activity.duration} minutes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Find Match Button */}
          {!hasSearched && (
            <button
              onClick={handleFindMatch}
              disabled={isSearching}
              className="w-full bg-gradient-to-r from-[#f87171] via-[#fb923c] to-[#fbbf24] text-black font-medium px-6 py-4 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              <Search size={20} />
              <span>{isSearching ? 'Searching for matches...' : 'Find Carpool Matches'}</span>
            </button>
          )}

          {/* Search Results */}
          {hasSearched && (
            <div className="space-y-6">
              {/* Results Header */}
              <div className="flex items-center justify-between">
                <div className="text-[#5cc5d4] font-medium">
                  {matches.length > 0 
                    ? `Found ${matches.length} carpool match${matches.length !== 1 ? 'es' : ''}!`
                    : 'No matches found for this activity'
                  }
                </div>
                {matches.length > 0 && (
                  <div className="text-gray-400 text-sm">
                    Showing top {matches.length} results
                  </div>
                )}
              </div>

              {/* Match Cards - Shown FIRST */}
              {matches.length > 0 && (
                <div className="space-y-6">
                  {matches.map((match, index) => (
                    <div key={match.id}>
                      <div className="text-gray-400 text-xs mb-2 uppercase tracking-wide">
                        Match #{index + 1}
                      </div>
                      <MatchCard match={match} userAddress={userInfo.address} />
                    </div>
                  ))}
                </div>
              )}

              {/* Map View - Shown AFTER matches */}
              {matches.length > 0 && (
                <div className="mt-8">
                  <div className="text-gray-400 text-sm mb-3 uppercase tracking-wide">
                    📍 View on Map
                  </div>
                  <CarpoolMap matches={matches} userAddress={userInfo.address} />
                </div>
              )}

              {/* No matches message */}
              {matches.length === 0 && (
                <div className="bg-[#0f1d33] rounded-lg p-8 text-center">
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="text-white mb-2">No matches found</h3>
                  <p className="text-gray-400 text-sm">
                    Try adjusting the activity day or time, or check if the venue name matches one in our database.
                  </p>
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-full bg-[#0f1d33] border border-[#2a3f5f] text-white px-6 py-4 rounded-lg hover:bg-[#1a2942] transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
