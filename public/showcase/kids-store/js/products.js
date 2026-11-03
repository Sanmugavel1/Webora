

function px(id, w) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w || 800}`;
}

const CATEGORIES = [
  { slug: "newborn",   name: "New Born Essentials",     icon: px(15511394, 300), tagline: "0–6 months" },
  { slug: "feeding",   name: "Feeding & Nursing",        icon: px(3955393, 300),  tagline: "Bottles, sippers & more" },
  { slug: "toys",      name: "Toys & Games",             icon: px(6692935, 300),  tagline: "Learn & play" },
  { slug: "baby-clothing", name: "Baby Clothing 0–2Y",   icon: px(34121887, 300), tagline: "Soft & organic" },
  { slug: "kids-fashion",  name: "Kids Fashion 2–8Y",    icon: px(13624503, 300), tagline: "Trendy outfits" },
  { slug: "footwear",  name: "Footwear",                 icon: px(30395128, 300), tagline: "Tiny steps, big style" },
  { slug: "nursery",   name: "Nursery & Furniture",      icon: px(6849274, 300), tagline: "Cribs, beds & decor" },
  { slug: "school",    name: "School Bags & Essentials", icon: px(4887244, 300),  tagline: "Back to school" },
  { slug: "maternity", name: "Maternity Wear",           icon: px(20770621, 300), tagline: "Comfort for moms-to-be" },
  { slug: "strollers", name: "Prams, Strollers & Gear",  icon: px(36530858, 300), tagline: "On-the-go essentials" }
];

const PRODUCTS = [

  { id: "LR001", cat: "newborn", name: "Royal Soft Organic Cotton Swaddle Wrap — Set of 3", price: 899, mrp: 1499, rating: 4.6, reviews: 1284, badge: "Bestseller", age: "0–3 months", img: px(15511394), desc: "Ultra-soft 100% organic cotton swaddle wraps that keep your newborn cosy and secure. Breathable, hypoallergenic and gentle on delicate skin." },
  { id: "LR002", cat: "newborn", name: "Your Brand Muslin Baby Blanket — Pink Blossom", price: 649, mrp: 999, rating: 4.5, reviews: 642, badge: "New", age: "0–12 months", img: px(37298569), desc: "6-layer muslin blanket, perfect for swaddling, tummy time or a stroller cover. Gets softer with every wash." },
  { id: "LR003", cat: "newborn", name: "Premium Newborn Gift Hamper — 12 Pcs Combo", price: 1799, mrp: 2999, rating: 4.8, reviews: 2103, badge: "Bestseller", age: "0–6 months", img: px(16579304), desc: "A beautifully packaged gift hamper with rompers, mittens, booties, bib and blanket — the perfect welcome-baby gift." },
  { id: "LR004", cat: "newborn", name: "Soft Touch Baby Bathrobe with Hood", price: 549, mrp: 899, rating: 4.4, reviews: 389, badge: "Sale", age: "0–18 months", img: px(39138625), desc: "Super-absorbent hooded bathrobe made from combed cotton terry, gentle enough for everyday use." },
  { id: "LR005", cat: "newborn", name: "Newborn Essentials Starter Kit — 20 Pcs", price: 2499, mrp: 3999, rating: 4.7, reviews: 956, badge: "Limited", age: "0–3 months", img: px(18410190), desc: "Everything a new parent needs in one box — vests, caps, mittens, booties, wipes pouch and more." },

  { id: "LR006", cat: "feeding", name: "Anti-Colic Baby Feeding Bottle Set — 250ml (Pack of 2)", price: 699, mrp: 1099, rating: 4.6, reviews: 3210, badge: "Bestseller", age: "0–12 months", img: px(3955393), desc: "BPA-free anti-colic bottles with a vented base to reduce gas, fussiness and burping." },
  { id: "LR007", cat: "feeding", name: "Silicone Nursing Cover with Carry Pouch", price: 799, mrp: 1299, rating: 4.5, reviews: 512, badge: "New", age: "Nursing", img: px(7282781), desc: "Breathable, lightweight nursing cover that gives moms privacy and comfort on the go." },
  { id: "LR008", cat: "feeding", name: "BPA Free Sipper Cup with Straw — 300ml", price: 349, mrp: 599, rating: 4.3, reviews: 874, badge: "Sale", age: "12+ months", img: px(7282255), desc: "Spill-proof sipper with a soft-grip handle, designed for little hands transitioning off the bottle." },
  { id: "LR009", cat: "feeding", name: "Insulated Baby Food Warmer Bag", price: 599, mrp: 999, rating: 4.4, reviews: 321, badge: "", age: "6+ months", img: px(6849544), desc: "Keeps bottles and food warm for hours — an essential for travel and outings." },
  { id: "LR010", cat: "feeding", name: "Premium Burp Cloths — Pack of 5", price: 449, mrp: 749, rating: 4.7, reviews: 1543, badge: "Bestseller", age: "0–12 months", img: px(11369287), desc: "Highly absorbent, extra-large burp cloths made from soft muslin cotton." },

  { id: "LR011", cat: "toys", name: "Musical Activity Play Gym with Hanging Toys", price: 1299, mrp: 2199, rating: 4.7, reviews: 2876, badge: "Bestseller", age: "0–12 months", img: px(6849274), desc: "A colourful play gym with dangling toys, mirror and music to stimulate your baby's senses." },
  { id: "LR012", cat: "toys", name: "Wooden Stacking Rainbow Toy Set", price: 649, mrp: 999, rating: 4.6, reviews: 1023, badge: "New", age: "18+ months", img: px(6692935), desc: "Handcrafted wooden rainbow stacker that builds fine motor skills and colour recognition." },
  { id: "LR013", cat: "toys", name: "Soft Plush Elephant Cuddle Toy — 45cm", price: 599, mrp: 899, rating: 4.8, reviews: 3421, badge: "Bestseller", age: "0+ months", img: px(4886896), desc: "Super-soft huggable elephant plush, machine washable and safety tested." },
  { id: "LR014", cat: "toys", name: "Colourful Stacking Cups Tower — 10 Pcs", price: 399, mrp: 699, rating: 4.5, reviews: 658, badge: "Sale", age: "12+ months", img: px(27661863), desc: "Nesting and stacking cups that teach counting, colours and size sequencing through play." },
  { id: "LR015", cat: "toys", name: "Toy Piano Musical Learning Table", price: 1499, mrp: 2499, rating: 4.6, reviews: 789, badge: "Limited", age: "12+ months", img: px(16145651), desc: "An interactive musical table with lights, sounds and a piano keyboard for early learning." },
  { id: "LR016", cat: "toys", name: "Ride-on Tricycle with Parent Handle", price: 3499, mrp: 5499, rating: 4.7, reviews: 1245, badge: "Bestseller", age: "2–5 years", img: px(32736255), desc: "A sturdy tricycle with a removable parent control handle, canopy and safety harness." },

  { id: "LR017", cat: "baby-clothing", name: "Organic Cotton Onesie Combo — Pack of 5", price: 899, mrp: 1499, rating: 4.6, reviews: 2341, badge: "Bestseller", age: "0–24 months", img: px(34121887), desc: "Breathable everyday onesies in a set of 5 assorted prints, made from GOTS-certified organic cotton." },
  { id: "LR018", cat: "baby-clothing", name: "Cozy Animal Print Fleece Romper", price: 649, mrp: 1099, rating: 4.5, reviews: 567, badge: "New", age: "0–18 months", img: px(28259749), desc: "Warm fleece romper with adorable animal prints, perfect for chilly days." },
  { id: "LR019", cat: "baby-clothing", name: "Cute Bear Hoodie Jumpsuit", price: 549, mrp: 899, rating: 4.4, reviews: 432, badge: "Sale", age: "0–12 months", img: px(7973642), desc: "A snuggly hooded jumpsuit with bear ears — an instant favourite for photos and outings." },
  { id: "LR020", cat: "baby-clothing", name: "Baby Girl Ruffle Party Dress — Golden Edition", price: 899, mrp: 1599, rating: 4.7, reviews: 1876, badge: "Bestseller", age: "6–24 months", img: px(29015875), desc: "A dreamy ruffled party dress with gold trim detailing, perfect for celebrations." },
  { id: "LR021", cat: "baby-clothing", name: "Twin Matching Pyjama Set", price: 799, mrp: 1299, rating: 4.5, reviews: 298, badge: "", age: "0–24 months", img: px(31380758), desc: "Soft cotton pyjama sets designed for twins or siblings — sold as a matching pair." },

  { id: "LR022", cat: "kids-fashion", name: "Kids Denim Jacket with Trendy Patchwork", price: 1299, mrp: 1999, rating: 4.5, reviews: 412, badge: "New", age: "3–8 years", img: px(38778561), desc: "A stylish denim jacket with patchwork detailing, layer-perfect for every season." },
  { id: "LR023", cat: "kids-fashion", name: "Girls Sequin Party Frock — Royal Gold", price: 1499, mrp: 2499, rating: 4.8, reviews: 1654, badge: "Bestseller", age: "3–8 years", img: px(13624503), desc: "A shimmering sequin party frock in royal gold — designed to make every occasion special." },
  { id: "LR024", cat: "kids-fashion", name: "Boys Casual Shirt & Shorts Combo", price: 899, mrp: 1399, rating: 4.4, reviews: 378, badge: "Sale", age: "2–7 years", img: px(6261908), desc: "A breathable cotton shirt and shorts combo, perfect for playdates and everyday wear." },
  { id: "LR025", cat: "kids-fashion", name: "Girls Yellow Sunshine Dress", price: 749, mrp: 1199, rating: 4.6, reviews: 523, badge: "", age: "2–6 years", img: px(15359689), desc: "A cheerful cotton dress in sunshine yellow with a twirl-worthy flared hem." },
  { id: "LR026", cat: "kids-fashion", name: "Trendy Kids Winter Beanie & Scarf Set", price: 599, mrp: 999, rating: 4.3, reviews: 267, badge: "New", age: "3–9 years", img: px(9511985), desc: "A cosy knit beanie and scarf set to keep your little one warm and stylish." },

  { id: "LR027", cat: "footwear", name: "Soft Sole Baby Walking Shoes", price: 599, mrp: 999, rating: 4.6, reviews: 1432, badge: "Bestseller", age: "6–18 months", img: px(13822967), desc: "Flexible soft-sole shoes designed to support your baby's first steps." },
  { id: "LR028", cat: "footwear", name: "Colourful Cartoon Print Baby Booties", price: 449, mrp: 749, rating: 4.4, reviews: 321, badge: "New", age: "0–12 months", img: px(35753260), desc: "Adorable cartoon-printed booties with an elastic ankle for a snug, comfy fit." },
  { id: "LR029", cat: "footwear", name: "Kids Sports Sneakers — Red Lace", price: 899, mrp: 1499, rating: 4.7, reviews: 1987, badge: "Bestseller", age: "3–10 years", img: px(30395128), desc: "Lightweight, cushioned sneakers built for the playground and everything after school." },
  { id: "LR030", cat: "footwear", name: "Pink Ballet Style Flats", price: 549, mrp: 899, rating: 4.5, reviews: 456, badge: "Sale", age: "2–7 years", img: px(31241090), desc: "Elegant ballet-style flats with a soft cushioned footbed for all-day comfort." },
  { id: "LR031", cat: "footwear", name: "Party Wear Bow Shoes — Black Shine", price: 699, mrp: 1099, rating: 4.6, reviews: 612, badge: "", age: "2–8 years", img: px(29737094), desc: "Glossy party shoes with a satin bow — a festive-season favourite." },

  { id: "LR032", cat: "nursery", name: "Premium Wooden Baby Crib with Mattress", price: 12999, mrp: 18999, rating: 4.7, reviews: 876, badge: "Bestseller", age: "0–3 years", img: px(3875085), desc: "Solid wood crib with adjustable height settings and a certified-safe mattress included." },
  { id: "LR033", cat: "nursery", name: "Convertible Baby Crib — Royal White", price: 15999, mrp: 22999, rating: 4.8, reviews: 543, badge: "New", age: "0–5 years", img: px(6849274), desc: "Grows with your child — converts from crib to toddler bed with a gorgeous royal-white finish." },
  { id: "LR034", cat: "nursery", name: "Nursery Bedding Set — Pink Blossom (7 Pcs)", price: 2499, mrp: 3999, rating: 4.5, reviews: 398, badge: "Sale", age: "0–3 years", img: px(4964488), desc: "A complete 7-piece bedding set including fitted sheet, pillow, bumper and quilt." },
  { id: "LR035", cat: "nursery", name: "Soft Baby Blanket & Pillow Combo", price: 899, mrp: 1499, rating: 4.4, reviews: 267, badge: "", age: "0–24 months", img: px(7937988), desc: "A plush blanket and contoured pillow combo for extra-comfortable naps." },
  { id: "LR036", cat: "nursery", name: "Kids Study Table & Chair Set", price: 4999, mrp: 7499, rating: 4.6, reviews: 712, badge: "Bestseller", age: "3–10 years", img: px(34784660), desc: "An ergonomic, height-adjustable study table and chair set for growing kids." },

  { id: "LR037", cat: "school", name: "Unicorn Theme School Backpack", price: 899, mrp: 1499, rating: 4.7, reviews: 2134, badge: "Bestseller", age: "3–10 years", img: px(4887244), desc: "A spacious, lightweight backpack with padded straps and a magical unicorn print." },
  { id: "LR038", cat: "school", name: "Superhero Print School Bag", price: 949, mrp: 1599, rating: 4.6, reviews: 1543, badge: "New", age: "3–10 years", img: px(6641892), desc: "A durable superhero-print backpack with multiple compartments for books and lunch." },
  { id: "LR039", cat: "school", name: "Orange Fun Print Kids Backpack", price: 699, mrp: 1199, rating: 4.4, reviews: 432, badge: "Sale", age: "2–8 years", img: px(8466011), desc: "A cheerful, compact backpack perfect for preschool and daycare essentials." },
  { id: "LR040", cat: "school", name: "Premium Water Bottle & Lunch Box Combo", price: 599, mrp: 999, rating: 4.5, reviews: 321, badge: "", age: "3–12 years", img: px(4887256), desc: "Leak-proof, BPA-free lunch box and bottle combo — food-safe and dishwasher friendly." },

  { id: "LR041", cat: "maternity", name: "Maternity Flowy Maxi Dress", price: 1299, mrp: 1999, rating: 4.6, reviews: 876, badge: "Bestseller", age: "Maternity", img: px(20770621), desc: "A breathable, flowy maxi dress designed for all-day comfort through every trimester." },
  { id: "LR042", cat: "maternity", name: "Nursing Friendly Kurta Set", price: 999, mrp: 1599, rating: 4.5, reviews: 543, badge: "New", age: "Maternity", img: px(9224346), desc: "A stylish kurta set with hidden nursing access, perfect for new and expecting moms." },
  { id: "LR043", cat: "maternity", name: "Maternity Comfort Wear Combo (3 Pcs)", price: 1799, mrp: 2799, rating: 4.4, reviews: 298, badge: "Sale", age: "Maternity", img: px(8365431), desc: "A soft, stretchable 3-piece maternity wear combo for everyday comfort." },
  { id: "LR044", cat: "maternity", name: "Pre & Post Natal Support Belt", price: 699, mrp: 1199, rating: 4.6, reviews: 654, badge: "", age: "Maternity", img: px(33677710), desc: "An adjustable support belt that eases back pain during and after pregnancy." },

  { id: "LR045", cat: "strollers", name: "Premium 3-in-1 Baby Stroller — Royal Gold Edition", price: 8999, mrp: 13999, rating: 4.7, reviews: 1234, badge: "Bestseller", age: "0–3 years", img: px(36530858), desc: "A luxurious 3-in-1 stroller with reversible seat, gold-tone frame and all-terrain wheels." },
  { id: "LR046", cat: "strollers", name: "Lightweight Foldable Travel Stroller", price: 5999, mrp: 8999, rating: 4.5, reviews: 543, badge: "New", age: "6 months–4 years", img: px(20243343), desc: "Folds down in one motion — ideal for flights, cabs and everyday errands." },
  { id: "LR047", cat: "strollers", name: "All-Terrain Jogger Stroller", price: 11999, mrp: 17999, rating: 4.6, reviews: 432, badge: "Sale", age: "6 months–4 years", img: px(15501373), desc: "Rugged suspension and large wheels make this stroller perfect for parks and jogging trails." },
  { id: "LR048", cat: "strollers", name: "Compact Umbrella Stroller", price: 3999, mrp: 5999, rating: 4.4, reviews: 321, badge: "", age: "6 months–3 years", img: px(11066654), desc: "An ultra-compact umbrella-fold stroller that's easy to carry and store." },
  { id: "LR049", cat: "strollers", name: "Car Seat cum Carry Cot — Safety Certified", price: 6999, mrp: 9999, rating: 4.8, reviews: 876, badge: "Bestseller", age: "0–15 months", img: px(22491728), desc: "A dual-purpose, crash-tested car seat and carry cot for safe travel from day one." }
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

function getCategory(slug) {
  return CATEGORIES.find(c => c.slug === slug);
}

function discountPct(p) {
  return Math.round(((p.mrp - p.price) / p.mrp) * 100);
}

function formatINR(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}
