import { useState } from 'react';
import { InfoForm } from './components/InfoForm';
import { ActivityManager } from './components/ActivityManager';
import { MatchFinder } from './components/MatchFinder';
import logoImage from 'figma:asset/93ca68faef15c522c188373423be0fec293a970c.png';

export interface Activity {
  id: string;
  childName: string;
  activityType: string;
  location: string;
  day: string;
  startTime: string;
  duration: number;
}

export interface UserInfo {
  area: string;
  address: string;
}

function App() {
  const [userInfo, setUserInfo] = useState<UserInfo>({
    area: '',
    address: ''
  });
  const [activities, setActivities] = useState<Activity[]>([]);

  return (
    <div className="min-h-screen bg-[#0a1628] text-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-[#5cc5d4] mb-2 flex items-center justify-center gap-3">
            🚗 KidPool
          </h1>
          <p className="text-gray-400">Smart carpool matching for busy families</p>
        </div>

        {/* Info Form */}
        <InfoForm userInfo={userInfo} setUserInfo={setUserInfo} />

        {/* Activity Manager */}
        <ActivityManager 
          activities={activities} 
          setActivities={setActivities}
          userInfo={userInfo}
        />

        {/* Match Finder - Removed as we now use the modal */}
        {/* {activities.length > 0 && (
          <MatchFinder 
            activities={activities}
            userInfo={userInfo}
          />
        )} */}
      </div>
    </div>
  );
}

export default App;