// FriendCard.tsx
import React from "react";

export interface Friend {
    id: number;
    name: string;
    image: string;
    mutualCount: number;
    mutualImages: string[];
}

interface Props {
    friend: Friend;
}

const FriendCard: React.FC<Props> = ({ friend }) => {
    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group">

            {/* Profile Image */}
            <div className="relative h-56 w-full overflow-hidden">
                <img
                    src={friend.image}
                    alt={friend.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Card Body */}
            <div className="p-4">
                <h2 className="font-semibold text-lg text-gray-800">
                    {friend.name}
                </h2>

                {/* Mutual Friends */}
                <div className="flex items-center mt-2 mb-4">
                    <div className="flex -space-x-2">
                        {friend.mutualImages.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt="mutual"
                                className="w-7 h-7 rounded-full border-2 border-white object-cover"
                            />
                        ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-3">
                        {friend.mutualCount} mutual friends
                    </span>
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-2">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition-all duration-300">
                        Add friend
                    </button>

                    <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 rounded-lg transition-all duration-300">
                        Remove
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FriendCard;
