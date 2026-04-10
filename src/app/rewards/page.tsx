"use client";

export default function RewardsPage() {
  const rewards = [
    { id: 1, name: "Border Express Pass", points: 500, desc: "Skip the wait with priority crossing access", icon: "🎫" },
    { id: 2, name: "Gas Station Discount", points: 200, desc: "$5 off at participating stations near the border", icon: "⛽" },
    { id: 3, name: "Free Coffee", points: 100, desc: "Redeem at any Café de la Frontera location", icon: "☕" },
    { id: 4, name: "Parking Voucher", points: 300, desc: "2 hours free parking at border lots", icon: "🅿️" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-1">Rewards</h2>
      <p className="text-gray-500 mb-6">Earn points by reporting wait times</p>

      <div className="bg-gradient-to-r from-[#00bcd4] to-[#0097a7] text-white rounded-2xl p-6 mb-6">
        <p className="text-sm opacity-80">Your Points</p>
        <p className="text-4xl font-bold">0</p>
        <p className="text-sm mt-2 opacity-80">
          Submit reports to earn points!
        </p>
      </div>

      <h3 className="font-semibold text-lg mb-3">Available Rewards</h3>
      <div className="space-y-3">
        {rewards.map((reward) => (
          <div
            key={reward.id}
            className="border border-gray-200 rounded-xl p-4 flex items-start gap-4"
          >
            <div className="text-3xl">{reward.icon}</div>
            <div className="flex-1">
              <div className="font-semibold">{reward.name}</div>
              <div className="text-sm text-gray-500">{reward.desc}</div>
              <div className="text-sm text-[#00bcd4] font-medium mt-1">
                {reward.points} points
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
