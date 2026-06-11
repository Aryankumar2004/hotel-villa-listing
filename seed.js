const mongoose = require('mongoose');
const Property = require('./models/Property');

mongoose.connect('mongodb://127.0.0.1:27017/hotelVillaDB')
    .then(() => console.log("MongoDB Connected for Seeding..."))
    .catch(err => console.log(err));

const sampleProperties = [
    { name: "Sun-Kissed Goan Villa", type: "Villa", location: "Goa", price: 8500, rating: 4.8, description: "A private luxury villa with a private pool near Calangute beach.", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=600&q=80" },
    { name: "The Taj Exotica Resort", type: "Hotel", location: "Goa", price: 15000, rating: 4.9, description: "Five-star luxury resort with direct private beach access.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80" },
    { name: "Snow View Alpine Resort", type: "Hotel", location: "Manali", price: 4500, rating: 4.5, description: "Cozy rooms offering breathtaking, panoramic views of snow-capped peaks.", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80" },
    { name: "Cedar Wood Himalayan Cabin", type: "Villa", location: "Manali", price: 9000, rating: 4.7, description: "An authentic wooden cottage surrounded by dense apple orchards.", image: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?auto=format&fit=crop&w=600&q=80" },
    { name: "The Ridge Colonial Stay", type: "Hotel", location: "Shimla", price: 5500, rating: 4.3, description: "A heritage hotel built during the British era, close to The Mall Road.", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=600&q=80" },
    { name: "Pinecrest Mountain Villa", type: "Villa", location: "Shimla", price: 12000, rating: 4.6, description: "Spacious multi-bedroom villa ideal for families seeking peace.", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=600&q=80" },
    { name: "The Pink City Palace", type: "Hotel", location: "Jaipur", price: 7500, rating: 4.7, description: "Experience royal hospitality with traditional Rajasthani architecture.", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" },
    { name: "Chhavi Desert Luxury Villa", type: "Villa", location: "Jaipur", price: 14000, rating: 4.9, description: "Modern luxury mixed with traditional heritage aesthetics and private courtyard.", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80" },
    { name: "Lake Pichola Heritage Palace", type: "Hotel", location: "Udaipur", price: 18000, rating: 4.9, description: "Stunning heritage resort floating on the edges of Lake Pichola.", image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=600&q=80" },
    { name: "Aravali Vista Villa", type: "Villa", location: "Udaipur", price: 11000, rating: 4.5, description: "A quiet, scenic villa overlooking the majestic Aravali mountain ranges.", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" },
    { name: "Naini Lake View Resort", type: "Hotel", location: "Nainital", price: 5000, rating: 4.2, description: "Beautiful lake-facing rooms located just a walking distance from Mall Road.", image: "https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?auto=format&fit=crop&w=600&q=80" },
    { name: "Oakwood Estate Villa", type: "Villa", location: "Nainital", price: 9500, rating: 4.6, description: "A secluded villa deep inside oak forests for total disconnect and peace.", image: "https://images.unsplash.com/photo-1549294413-26f195afcbce?auto=format&fit=crop&w=600&q=80" },
    { name: "The Cloud End Resort", type: "Hotel", location: "Mussoorie", price: 6000, rating: 4.4, description: "Perched high up on the hills, offering clear views of the Doon Valley.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80" },
    { name: "Mist Valley Stone Cottage", type: "Villa", location: "Mussoorie", price: 10500, rating: 4.8, description: "Charming stone-built colonial cottage with an open bonfire area.", image: "https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=600&q=80" },
    { name: "Ganga Waves Spiritual Resort", type: "Hotel", location: "Rishikesh", price: 4000, rating: 4.5, description: "Riverside hotel featuring an in-house yoga center and spiritual sessions.", image: "https://images.unsplash.com/photo-1521783988139-89397d761dce?auto=format&fit=crop&w=600&q=80" },
    { name: "The Divine River Villa", type: "Villa", location: "Rishikesh", price: 8000, rating: 4.7, description: "Luxury villa on the banks of the River Ganges with private steps to the water.", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=600&q=80" },
    { name: "Kumarakom Backwater Resort", type: "Hotel", location: "Kerala", price: 11000, rating: 4.8, description: "Traditional luxury wooden cottages built right over the serene backwaters.", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=600&q=80" },
    { name: "Munnar Spice Plantation Villa", type: "Villa", location: "Kerala", price: 7500, rating: 4.6, description: "Stay inside an active spice farm surrounded by endless green tea estates.", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=600&q=80" },
    { name: "The Blue Mountain Resort", type: "Hotel", location: "Ooty", price: 5200, rating: 4.3, description: "Classic British style hotel featuring premium rose gardens.", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80" },
    { name: "Fern Hill Heritage Villa", type: "Villa", location: "Ooty", price: 13000, rating: 4.7, description: "Palatial estate offering grand interiors and breathtaking landscape views.", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80" },
    { name: "Vagator Beachfront Hotel", type: "Hotel", location: "Goa", price: 9000, rating: 4.4, description: "Modern beachfront rooms overlooking the Arabian Sea with a beach bar.", image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=600&q=80" },
    { name: "Solang Valley Ski Resort", type: "Hotel", location: "Manali", price: 7000, rating: 4.6, description: "Perfect stay for adventure lovers with easy ski-slope access.", image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80" },
    { name: "Amber Fort Heritage Villa", type: "Villa", location: "Jaipur", price: 16000, rating: 4.9, description: "Exquisite royal villa with sweeping views of the historic Amber Fort.", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80" },
    { name: "Alleppey Luxury Houseboat", type: "Hotel", location: "Kerala", price: 12500, rating: 4.7, description: "A floating hotel cruising through the famous palm-fringed backwaters.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
    { name: "Nilgiri Foothills Cottage", type: "Villa", location: "Ooty", price: 6800, rating: 4.4, description: "Quaint cottage nestled quietly in the peaceful valleys of Nilgiri.", image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=600&q=80" }
];

const seedDB = async () => {
    await Property.deleteMany({});
    await Property.insertMany(sampleProperties);
    console.log("Database successfully seeded with 25 properties!");
    mongoose.connection.close();
};

seedDB();