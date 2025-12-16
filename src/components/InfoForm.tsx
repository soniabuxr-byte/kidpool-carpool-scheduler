import { Home, Users } from 'lucide-react';
import { UserInfo } from '../App';
import { getParentCountByArea } from '../data/carpoolData';

interface InfoFormProps {
  userInfo: UserInfo;
  setUserInfo: (info: UserInfo) => void;
}

const AREAS = [
  'San Ramon / Tri-Valley',
  'Dublin / Pleasanton',
  'Danville / Alamo',
];

export function InfoForm({ userInfo, setUserInfo }: InfoFormProps) {
  const parentsCount = userInfo.area ? getParentCountByArea(userInfo.area) : 0;

  return (
    <div className="bg-[#1a2942] rounded-xl p-8 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Home className="text-[#5cc5d4]" size={24} />
        <h2>Your Information</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-gray-400 text-sm mb-2">
            SELECT YOUR AREA
          </label>
          <select
            className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white"
            value={userInfo.area}
            onChange={(e) => setUserInfo({ ...userInfo, area: e.target.value })}
          >
            <option value="">Select area...</option>
            {AREAS.map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
          {userInfo.area && (
            <div className="mt-3 text-[#4ade80] text-sm flex items-center gap-2">
              <Users size={16} />
              <span>Found {parentsCount} families in {userInfo.area}</span>
            </div>
          )}
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-2">
            YOUR HOME ADDRESS
          </label>
          <input
            type="text"
            className="w-full bg-[#0f1d33] border border-[#2a3f5f] rounded-lg px-4 py-3 text-white placeholder-gray-500"
            placeholder="e.g., 123 Main St, San Ramon, CA 94582"
            value={userInfo.address}
            onChange={(e) => setUserInfo({ ...userInfo, address: e.target.value })}
          />
          <p className="text-gray-500 text-xs mt-2">
            Your address helps find nearby carpool matches
          </p>
        </div>
      </div>
    </div>
  );
}
