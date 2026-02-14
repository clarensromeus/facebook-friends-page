// FriendsGrid.tsx
import React from "react";
import FriendCard, { type Friend } from "./component/FriendCard";

const friends: Friend[] = [
  {
    id: 1,
    name: "Woodline Thélusma",
    image: "https://cdn.britannica.com/35/157835-050-0CD3A8A5/Jennifer-Lopez-2010.jpg",
    mutualCount: 95,
    mutualImages: [
      "https://randomuser.me/api/portraits/women/1.jpg",
      "https://randomuser.me/api/portraits/men/2.jpg",
    ],
  },
  {
    id: 2,
    name: "Eman Savitha",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    mutualCount: 1,
    mutualImages: [
      "https://randomuser.me/api/portraits/men/3.jpg",
    ],
  },
  {
    id: 3,
    name: "Joelissa Alexis",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    mutualCount: 3,
    mutualImages: [
      "https://randomuser.me/api/portraits/women/4.jpg",
      "https://randomuser.me/api/portraits/women/5.jpg",
    ],
  },
  {
    id: 4,
    name: "Sundar pichai",
    image: "https://s7d1.scene7.com/is/image/wbcollab/sundar_pichai_google_ceo-1?qlt=75&resMode=sharp2",
    mutualCount: 2,
    mutualImages: [
      "https://randomuser.me/api/portraits/women/4.jpg",
      "https://randomuser.me/api/portraits/women/5.jpg",
    ],
  },
  {
    id: 5,
    name: "Elon Musk",
    image: "https://qz.com/cdn-cgi/image/width=1920,quality=85,format=auto/https://assets.qz.com/media/331423b12c7445264e9346deb167c3de.jpg",
    mutualCount: 1,
    mutualImages: [
      "https://randomuser.me/api/portraits/women/4.jpg",
    ],
  },
  {
    id: 6,
    name: "Cristiano Ronaldo",
    image: "https://sportsmatik.com/uploads/world-events/players/cristiano-ronaldo_1564471718.jpg",
    mutualCount: 1,
    mutualImages: [
      "https://randomuser.me/api/portraits/women/4.jpg",
    ],
  },
];

const FriendsGrid: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        People You May Know
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {friends.map((friend) => (
          <FriendCard key={friend.id} friend={friend} />
        ))}
      </div>
    </div>
  );
};

export default FriendsGrid;
