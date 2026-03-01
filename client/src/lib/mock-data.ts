export interface PG {
  id: string;
  title: string;
  location: string;
  price: number;
  gender: 'Male' | 'Female' | 'Co-ed';
  type: 'Private Room' | 'Double Sharing' | 'Triple Sharing';
  rating: number;
  reviews: number;
  images: string[];
  amenities: string[];
  description: string;
  owner: {
    name: string;
    verified: boolean;
    joinedDate: string;
  };
}

export const MOCK_PGS: PG[] = [
  {
    id: "1",
    title: "The Oasis Premium Residence",
    location: "Koramangala, Bhopal",
    price: 18000,
    gender: "Co-ed",
    type: "Private Room",
    rating: 4.9,
    reviews: 128,
    images: [
      "/src/assets/images/room_1.jpg",
      "/src/assets/images/room_2.jpg"
    ],
    amenities: ["High-speed WiFi", "Air Conditioning", "Daily Housekeeping", "Premium Meals", "In-house Gym", "Smart TV"],
    description: "Experience luxury living in the heart of the city. The Oasis offers fully furnished premium suites with resort-like amenities and a vibrant community of young professionals.",
    owner: {
      name: "Rajesh Kumar",
      verified: true,
      joinedDate: "Mar 2021"
    }
  },
  {
    id: "2",
    title: "Serenity Girls Hostel",
    location: "HSR Layout, Indore",
    price: 12500,
    gender: "Female",
    type: "Double Sharing",
    rating: 4.7,
    reviews: 86,
    images: [
      "/src/assets/images/room_3.jpg",
      "/src/assets/images/room_4.jpg"
    ],
    amenities: ["WiFi", "Laundry", "Security 24/7", "Meals Included", "Study Area"],
    description: "A safe, secure, and peaceful environment designed exclusively for female students and professionals. Features modern aesthetics and comfortable shared spaces.",
    owner: {
      name: "Priya Sharma",
      verified: true,
      joinedDate: "Jan 2022"
    }
  },
  {
    id: "3",
    title: "Urban Nest Co-living",
    location: "Indiranagar, Bhopal",
    price: 15000,
    gender: "Male",
    type: "Private Room",
    rating: 4.5,
    reviews: 42,
    images: [
      "/src/assets/images/room_5.jpg",
      "/src/assets/images/room_6.jpg"
    ],
    amenities: ["WiFi", "AC", "Power Backup", "Gaming Zone", "Kitchenette"],
    description: "Modern, minimalist spaces for the modern professional. Urban Nest combines privacy with great communal areas to work and unwind.",
    owner: {
      name: "Vikram Singh",
      verified: false,
      joinedDate: "Nov 2023"
    }
  },
  {
    id: "4",
    title: "Harmony Exec Suites",
    location: "Whitefield, Indore",
    price: 22000,
    gender: "Co-ed",
    type: "Private Room",
    rating: 4.8,
    reviews: 215,
    images: [
      "/src/assets/images/room_2.jpg",
      "/src/assets/images/room_4.jpg"
    ],
    amenities: ["WiFi", "Central AC", "Laundry", "Swimming Pool", "Gourmet Meals", "Parking"],
    description: "Tailored for IT executives. Walk to work, return to luxury. Featuring hotel-style services and top-tier security.",
    owner: {
      name: "Prestige Group",
      verified: true,
      joinedDate: "Aug 2020"
    }
  },
  {
    id: "5",
    title: "Student Hub Residency",
    location: "BTM Layout, Burhanpur",
    price: 8500,
    gender: "Male",
    type: "Triple Sharing",
    rating: 4.2,
    reviews: 310,
    images: [
      "/src/assets/images/room_6.jpg",
      "/src/assets/images/room_1.jpg"
    ],
    amenities: ["WiFi", "Meals Included", "Library", "Washing Machine"],
    description: "Affordable, clean, and vibrant student accommodation. Just minutes away from major coaching centers and colleges.",
    owner: {
      name: "StudentHub LLC",
      verified: true,
      joinedDate: "Feb 2019"
    }
  },
  {
    id: "6",
    title: "Blossom Boutique Stays",
    location: "Jayanagar, Bhopal",
    price: 14000,
    gender: "Female",
    type: "Double Sharing",
    rating: 4.6,
    reviews: 94,
    images: [
      "/src/assets/images/room_4.jpg",
      "/src/assets/images/room_3.jpg"
    ],
    amenities: ["WiFi", "AC", "Balcony", "Common Kitchen", "Yoga Deck"],
    description: "Beautifully designed boutique rooms with plenty of natural light and private balconies. A true haven in the bustling city.",
    owner: {
      name: "Anita Desai",
      verified: true,
      joinedDate: "Oct 2022"
    }
  }
];

export const MOCK_USER = {
  name: "Arjun Mehta",
  role: "Tenant", // Can be Admin, Owner, Tenant
  email: "arjun@example.com",
  avatar: "https://i.pravatar.cc/150?u=arjun",
  saved: ["1", "4"],
  bookings: [
    {
      id: "BK-8492",
      pgId: "2",
      status: "Approved",
      date: "Oct 15, 2023",
      moveIn: "Nov 01, 2023"
    }
  ]
};