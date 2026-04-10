"use client";

export default function ProfilePage() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-1">Profile</h2>
      <p className="text-gray-500 mb-6">Manage your account</p>

      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-3xl text-gray-400 mb-3">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <p className="font-semibold text-lg">Guest User</p>
        <p className="text-sm text-gray-500">Sign in to save your reports</p>
      </div>

      <div className="space-y-2">
        {[
          { label: "Sign In / Sign Up", icon: "→" },
          { label: "Notification Settings", icon: "🔔" },
          { label: "Favorite Crossings", icon: "⭐" },
          { label: "Report History", icon: "📋" },
          { label: "Language", icon: "🌐" },
          { label: "About CruzAI", icon: "ℹ️" },
        ].map((item) => (
          <button
            key={item.label}
            className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <span className="font-medium">{item.label}</span>
            <span className="text-gray-400">{item.icon}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
