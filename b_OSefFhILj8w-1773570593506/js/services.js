// Sample Services Data
const servicesData = [
    {
        id: 1,
        name: "TechFix Laptop Repair",
        category: "Laptop Repair",
        rating: 4.8,
        location: "0.5 km away",
        distance: 0.5,
        image: "💻",
        description: "Fast and reliable laptop repair service. We fix all brands and models. Same day service available.",
        phone: "+91-98765-43210",
        address: "Tech Park, College Road, Near Campus Gate",
        reviews: [
            { username: "Rahul Kumar", rating: 5, text: "Excellent service! Fixed my laptop in 2 hours." },
            { username: "Priya Singh", rating: 4, text: "Good work, but slightly expensive." }
        ]
    },
    {
        id: 2,
        name: "QuickLaundry Express",
        category: "Laundry",
        rating: 4.6,
        location: "0.8 km away",
        distance: 0.8,
        image: "👔",
        description: "Professional laundry and dry cleaning service. 24-hour turnaround time. Free pickup & delivery.",
        phone: "+91-98765-43211",
        address: "Main Street, Behind College Mess",
        reviews: [
            { username: "Amit Patel", rating: 5, text: "Very convenient service with free delivery." },
            { username: "Neha Sharma", rating: 4, text: "Good quality but delivery was delayed once." }
        ]
    },
    {
        id: 3,
        name: "HomeStyle Tiffin Service",
        category: "Tiffin Service",
        rating: 4.7,
        location: "0.3 km away",
        distance: 0.3,
        image: "🍱",
        description: "Healthy home-cooked meals. Vegetarian and non-vegetarian options. Customizable diet plans.",
        phone: "+91-98765-43212",
        address: "Residential Complex A, Campus Road",
        reviews: [
            { username: "Varun Kumar", rating: 5, text: "Amazing food! Just like home-cooked meals." },
            { username: "Sneha Das", rating: 5, text: "Best tiffin service near campus!" }
        ]
    },
    {
        id: 4,
        name: "PrintPro Services",
        category: "Printing",
        rating: 4.5,
        location: "0.6 km away",
        distance: 0.6,
        image: "🖨️",
        description: "Professional printing and photocopying. Color and B&W printing. Binding and lamination available.",
        phone: "+91-98765-43213",
        address: "Market Complex, Near Campus",
        reviews: [
            { username: "Isha Verma", rating: 4, text: "Good quality prints. Reasonable prices." }
        ]
    },
    {
        id: 5,
        name: "Einstein Tutor Academy",
        category: "Tutors",
        rating: 4.9,
        location: "1.2 km away",
        distance: 1.2,
        image: "📚",
        description: "Expert tutors for all subjects. One-on-one sessions and group classes available. Online & offline.",
        phone: "+91-98765-43214",
        address: "Education Center, Crescent Road",
        reviews: [
            { username: "Rohan Gupta", rating: 5, text: "Excellent tutors! Improved my grades significantly." },
            { username: "Divya Nair", rating: 5, text: "Very professional and patient teachers." }
        ]
    },
    {
        id: 6,
        name: "SpeedBike Repairs",
        category: "Bike Repair",
        rating: 4.4,
        location: "1.5 km away",
        distance: 1.5,
        image: "🚲",
        description: "Complete bike repair and maintenance. Parts replacement. Emergency breakdown service available.",
        phone: "+91-98765-43215",
        address: "Industrial Area, Near Workshop Zone",
        reviews: [
            { username: "Karan Singh", rating: 4, text: "Reliable service and fair prices." }
        ]
    },
    {
        id: 7,
        name: "CampusView PG Rooms",
        category: "PG Rooms",
        rating: 4.6,
        location: "2.0 km away",
        distance: 2.0,
        image: "🏠",
        description: "Spacious and clean PG rooms near campus. Furnished with WiFi, AC, and attached bathroom.",
        phone: "+91-98765-43216",
        address: "Residential Area, College Extension Road",
        reviews: [
            { username: "Sanjay Das", rating: 5, text: "Excellent rooms! Very welcoming owners." },
            { username: "Pooja Sharma", rating: 4, text: "Good location and amenities." }
        ]
    },
    {
        id: 8,
        name: "ShinyClean Services",
        category: "Room Cleaning",
        rating: 4.7,
        location: "0.7 km away",
        distance: 0.7,
        image: "🧹",
        description: "Professional room cleaning and maintenance. Eco-friendly products. Weekly and monthly packages.",
        phone: "+91-98765-43217",
        address: "Service Center, Main Campus Avenue",
        reviews: [
            { username: "Arjun Desai", rating: 5, text: "Very thorough cleaning. Highly recommended!" }
        ]
    },
    {
        id: 9,
        name: "FreshFood Cafe",
        category: "Tiffin Service",
        rating: 4.8,
        location: "0.4 km away",
        distance: 0.4,
        image: "🍱",
        description: "Quick and healthy food. Breakfast, lunch, and dinner. Affordable student packages.",
        phone: "+91-98765-43218",
        address: "Mess Road, Student Hub",
        reviews: [
            { username: "Nikhil Roy", rating: 5, text: "Best value for money!" },
            { username: "Ananya Iyer", rating: 5, text: "Food is always fresh and tasty." }
        ]
    },
    {
        id: 10,
        name: "TechMasters Computer Repair",
        category: "Laptop Repair",
        rating: 4.7,
        location: "1.0 km away",
        distance: 1.0,
        image: "💻",
        description: "Expert computer and laptop repair. Hardware upgrades. Virus removal and data recovery.",
        phone: "+91-98765-43219",
        address: "Tech Zone, Commercial Complex",
        reviews: [
            { username: "Ashok Kumar", rating: 5, text: "Fixed my laptop completely. Very professional." }
        ]
    },
    {
        id: 11,
        name: "Express Laundry Hub",
        category: "Laundry",
        rating: 4.5,
        location: "1.3 km away",
        distance: 1.3,
        image: "👔",
        description: "Quick laundry service. Ironing available. Monthly packages for students.",
        phone: "+91-98765-43220",
        address: "Service Road, Near Hostel Area",
        reviews: [
            { username: "Ravi Kumar", rating: 4, text: "Good service, quick delivery." }
        ]
    },
    {
        id: 12,
        name: "ColorPrint Studio",
        category: "Printing",
        rating: 4.6,
        location: "0.9 km away",
        distance: 0.9,
        image: "🖨️",
        description: "High-quality printing. Posters, banners, stickers. Custom designs. Rush orders accepted.",
        phone: "+91-98765-43221",
        address: "Market Street, Student Zone",
        reviews: [
            { username: "Shreya Mehta", rating: 5, text: "Excellent quality and fast service!" }
        ]
    }
];

// Sample Reviews Data
const reviewsData = [];

// Get all services
function getAllServices() {
    return servicesData;
}

// Get service by ID
function getServiceById(id) {
    return servicesData.find(service => service.id === id);
}

// Filter services by category
function filterByCategory(category) {
    return servicesData.filter(service => service.category === category);
}

// Filter services by rating
function filterByRating(minRating) {
    return servicesData.filter(service => service.rating >= minRating);
}

// Filter services by distance
function filterByDistance(maxDistance) {
    return servicesData.filter(service => service.distance <= maxDistance);
}

// Search services by name
function searchServices(query) {
    return servicesData.filter(service =>
        service.name.toLowerCase().includes(query.toLowerCase()) ||
        service.category.toLowerCase().includes(query.toLowerCase())
    );
}

// Get unique categories
function getCategories() {
    const categories = new Set(servicesData.map(service => service.category));
    return Array.from(categories);
}
