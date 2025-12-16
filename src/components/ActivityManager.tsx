import { useState } from 'react';
import { Plus, MapPin, Calendar, Clock, Timer, X, Sparkles } from 'lucide-react';
import { Activity } from '../App';
import { ActivityModal } from './ActivityModal';
import { getActivitySuggestions } from '../utils/matchingAlgorithm';

interface ActivityManagerProps {
  activities: Activity[];
  setActivities: (activities: Activity[]) => void;
  userInfo: { area: string; address: string };
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Popular activity venues from the database
const POPULAR_VENUES = [
  { name: 'Dublin Gymnastics & Sports', type: 'Gymnastics' },
  { name: 'Studio 925 Dance & Cheer', type: 'Dance' },
  { name: 'San Ramon Soccer Club Fields', type: 'Soccer' },
  { name: 'Tri-Valley Swim Center', type: 'Swimming' },
  { name: 'Little Stars Music School', type: 'Music' },
  { name: 'NextGen Coding Lab', type: 'Coding' },
  { name: 'Valley STEM Robotics Club', type: 'Robotics' },
  { name: 'Zen Martial Arts Dojo', type: 'Martial Arts' },
  { name: 'Canyon View Tennis Center', type: 'Tennis' },
  { name: 'Danville Youth Theater', type: 'Theater' },
  { name: 'Bright Minds Tutoring', type: 'Tutoring' },
  { name: 'Thunder Hoops Basketball Academy', type: 'Basketball' },
  { name: 'Pleasanton Skating Rink', type: 'Skating' },
  { name: 'San Ramon Library Programs', type: 'Library' },
  { name: 'Valley Dance & Arts Studio', type: 'Dance' },
];

export function ActivityManager({ activities, setActivities, userInfo }: ActivityManagerProps) {
  const [childName, setChildName] = useState('');
  const [activityType, setActivityType] = useState('');
  const [location, setLocation] = useState('');
  const [day, setDay] = useState('');
  const [startTime, setStartTime] = useState('');
  const [duration, setDuration] = useState('60');
  const [showModal, setShowModal] = useState(false);
  const [currentActivity, setCurrentActivity] = useState<Activity | null>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleAddActivity = () => {
    if (!childName || !activityType || !location || !day || !startTime || !duration) {
      return;
    }

    const newActivity: Activity = {
      id: Date.now().toString(),
      childName,
      activityType,
      location,
      day,
      startTime,
      duration: parseInt(duration)
    };

    setActivities([...activities, newActivity]);
    setCurrentActivity(newActivity);
    setShowModal(true);

    // Reset form
    setChildName('');
    setActivityType('');
    setLocation('');
    setDay('');
    setStartTime('');
    setDuration('60');
  };

  const handleRemoveActivity = (id: string) => {
    setActivities(activities.filter(a => a.id !== id));
  };

  const handleSelectVenue = (venue: typeof POPULAR_VENUES[0]) => {
    setActivityType(venue.type);
    setLocation(venue.name);
    setShowSuggestions(false);
  };

  // Format time for display
  const formatTimeDisplay = (time: string) => {
    if (!time) return '';
    const [hours, mins] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours % 12 || 12;
    return `${displayHour}:${mins.toString().padStart(2, '0')} ${period}`;
  };

  return (
    <>
      <div className="bg-[#1a2942] rounded-xl p-8 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="text-2xl">⚽</div>
            <h2>Add Your Child's Activity</h2>
          </div>
          <button
            onClick={() => setShowSuggestions(!showSuggestions)}
            className="text-[#5cc5d4] text-sm flex items-center gap-1 hover:underline"
          >
            <Sparkles size={14} />
            Quick Fill
          </button>
        </div>
        
        {showSuggestions && (
          <div className="mb-6 bg-[#0f1d33] rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-3">Popular activities in the Tri-Valley area:</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR_VENUES.map((venue) => (
                <button
                  key={venue.name}
                  onClick={() => handleSelectVenue(venue)}
                  className="bg-[#1a2942] text-sm px-3 py-1.5 rounded-full border border-[#2a3f5f] hover:border-[#5cc5d4] hover:text-[#5cc5d4] transition-colors"
                >
                  {venue.type}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <p className="text-gray-400 text-sm mb-6">
          Enter activity details to find matching parents for carpooling
        </p>

        <div className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">
                CHILD'S NAME
              </label>
              <input
                type="text"
                className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white placeholder-gray-500"
                placeholder="e.g., Emma"
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">
                ACTIVITY TYPE
              </label>
              <input
                type="text"
                className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white placeholder-gray-500"
                placeholder="e.g., Soccer, Dance, Swimming"
                value={activityType}
                onChange={(e) => setActivityType(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">
              ACTIVITY LOCATION / VENUE NAME
            </label>
            <input
              type="text"
              className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white placeholder-gray-500"
              placeholder="e.g., San Ramon Soccer Club, Studio 925 Dance"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
            <p className="text-gray-500 text-xs mt-1">
              Tip: Enter the venue name to find exact matches
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">
                DAY OF WEEK
              </label>
              <select
                className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white"
                value={day}
                onChange={(e) => setDay(e.target.value)}
              >
                <option value="">Select day...</option>
                {DAYS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">
                START TIME
              </label>
              <input
                type="time"
                className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
            </div>
          </div>

          <div className="md:w-1/2 md:pr-2">
            <label className="block text-gray-400 text-sm mb-2">
              DURATION (MINUTES)
            </label>
            <select
              className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="30">30 minutes</option>
              <option value="45">45 minutes</option>
              <option value="60">1 hour</option>
              <option value="90">1.5 hours</option>
              <option value="120">2 hours</option>
            </select>
          </div>

          <button
            onClick={handleAddActivity}
            disabled={!childName || !activityType || !location || !day || !startTime}
            className="w-full bg-gradient-to-r from-[#5cc5d4] via-[#e8a87c] to-[#f9dc5c] text-black px-6 py-4 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus size={20} />
            <span>Add Activity & Find Matches</span>
          </button>
        </div>

        {/* Added Activities List */}
        {activities.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-gray-400 text-sm">YOUR ACTIVITIES ({activities.length})</h3>
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="bg-[#0f1d33] border-l-4 border-[#5cc5d4] rounded-lg p-4 relative"
              >
                <button
                  onClick={() => handleRemoveActivity(activity.id)}
                  className="absolute top-4 right-4 text-red-400 hover:text-red-300 transition-colors"
                >
                  <X size={20} />
                </button>
                
                <h3 className="mb-3">
                  {activity.childName} - {activity.activityType}
                </h3>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-red-400" />
                    <span>{activity.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-blue-400" />
                    <span>{activity.day}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-green-400" />
                    <span>{formatTimeDisplay(activity.startTime)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Timer size={16} className="text-purple-400" />
                    <span>{activity.duration} min</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCurrentActivity(activity);
                    setShowModal(true);
                  }}
                  className="mt-3 text-[#5cc5d4] text-sm hover:underline"
                >
                  Find matches again →
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Activity Modal */}
      {showModal && currentActivity && (
        <ActivityModal
          activity={currentActivity}
          onClose={() => setShowModal(false)}
          userInfo={userInfo}
        />
      )}
    </>
  );
}
