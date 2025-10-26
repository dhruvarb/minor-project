// src/data/sampleParkings.js

export const sampleParkings = [
  {
    id: 1,
    name: "City Center Parking",
    owner: "Ramesh Parking Services",
    location: "MG Road, Bengaluru",
    latitude: 12.9716,
    longitude: 77.5946,
    hasEVCharging: true,
    capacity: {
      car: 40,
      bike: 60,
      evCar: 10,
      evBike: 15,
      miniBus: 5,
    },
    prices: {
      hourly: {
        car: 30,
        bike: 15,
        evCar: 35,
        evBike: 20,
      },
      daily: {
        car: 200,
        bike: 100,
        evCar: 250,
        evBike: 150,
      },
      monthly: {
        car: 3500,
        bike: 2000,
        evCar: 4000,
        evBike: 2500,
      },
    },
    features: ["CCTV Surveillance", "Security Guards", "EV Charging", "Shaded Area"],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1000&q=60",
  },
  {
    id: 2,
    name: "Metro Mall Parking",
    owner: "Metro Group",
    location: "JP Nagar, Bengaluru",
    latitude: 12.9092,
    longitude: 77.5853,
    hasEVCharging: false,
    capacity: {
      car: 50,
      bike: 80,
      evCar: 0,
      evBike: 0,
      miniBus: 10,
    },
    prices: {
      hourly: {
        car: 25,
        bike: 10,
        evCar: 0,
        evBike: 0,
      },
      daily: {
        car: 150,
        bike: 70,
        evCar: 0,
        evBike: 0,
      },
      monthly: {
        car: 3000,
        bike: 1500,
        evCar: 0,
        evBike: 0,
      },
    },
    features: ["CCTV Surveillance", "24/7 Access", "Indoor Parking"],
    image:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1000&q=60",
  },
  {
    id: 3,
    name: "EV Smart Park",
    owner: "GreenCharge Pvt Ltd",
    location: "Whitefield, Bengaluru",
    latitude: 12.9698,
    longitude: 77.7499,
    hasEVCharging: true,
    capacity: {
      car: 30,
      bike: 50,
      evCar: 20,
      evBike: 25,
      miniBus: 2,
    },
    prices: {
      hourly: {
        car: 35,
        bike: 20,
        evCar: 40,
        evBike: 25,
      },
      daily: {
        car: 220,
        bike: 120,
        evCar: 280,
        evBike: 160,
      },
      monthly: {
        car: 4000,
        bike: 2200,
        evCar: 4500,
        evBike: 2700,
      },
    },
    features: [
      "EV Fast Charging",
      "CCTV Surveillance",
      "Security Guards",
      "Covered Parking",
    ],
    image:
      "https://images.unsplash.com/photo-1617886322207-6f504e7472c5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8RVYlMjBwYXJraW5nfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
  },
  {
    id: 4,
    name: "Airport Express Parking",
    owner: "SkyPark Pvt Ltd",
    location: "Kempegowda Intl. Airport",
    latitude: 13.1986,
    longitude: 77.7066,
    hasEVCharging: true,
    capacity: {
      car: 150,
      bike: 100,
      evCar: 40,
      evBike: 30,
      miniBus: 20,
    },
    prices: {
      hourly: {
        car: 50,
        bike: 20,
        evCar: 60,
        evBike: 25,
      },
      daily: {
        car: 300,
        bike: 120,
        evCar: 350,
        evBike: 150,
      },
      monthly: {
        car: 5000,
        bike: 2500,
        evCar: 5500,
        evBike: 3000,
      },
    },
    features: [
      "CCTV Surveillance",
      "Security Guards",
      "EV Charging",
      "VIP Lounge Access",
      "Valet Parking",
    ],
    image:
      "https://images.unsplash.com/photo-1561310727-11876015eb33?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlycG9ydCUyMHBhcmtpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
  },
];
