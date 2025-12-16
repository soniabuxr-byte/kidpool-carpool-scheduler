import { useState } from 'react';
import { Search } from 'lucide-react';
import { Activity, UserInfo } from '../App';
import { MatchCard } from './MatchCard';
import { generateMatches, CarpoolMatch } from '../utils/matchingAlgorithm';

interface MatchFinderProps {
  activities: Activity[];
  userInfo: UserInfo;
}

export function MatchFinder({ activities, userInfo }: MatchFinderProps) {
  const [matches, setMatches] = useState<CarpoolMatch[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleFindMatches = () => {
    const foundMatches = generateMatches(activities, userInfo);
    setMatches(foundMatches);
    setHasSearched(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#1a2942] rounded-xl p-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl">✨</span>
          <h2>Find Matches</h2>
        </div>
        <p className="text-gray-400 mb-6">
          Discover parents within 15 miles who can help with your kids' activities
        </p>

        <button
          onClick={handleFindMatches}
          className="w-full bg-gradient-to-r from-[#f87171] via-[#fb923c] to-[#fbbf24] text-black px-6 py-4 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <Search size={20} />
          <span>Find Carpool Matches</span>
        </button>
      </div>

      {hasSearched && (
        <>
          <div className="text-[#5cc5d4]">
            Found {matches.length} carpool match{matches.length !== 1 ? 'es' : ''}!
          </div>

          <div className="space-y-6">
            {matches.map((match) => (
              <MatchCard key={match.id} match={match} userAddress={userInfo.address} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}