/**
 * =====================================================================
 *  Clinic content for Metro Dental Clinic (same details as the Metro website).
 *  Edit this file to change phone numbers, branches, services or reviews.
 * =====================================================================
 */

// Kept for the shop / checkout code (Razorpay checkout title, etc.)
export const clinic = {
  name: 'Metro Dental Clinic',
  shortName: 'Metro Dental',
  tagline: 'Your Smile, Our Care.',
  phone: '91768 24722',
  phoneRaw: '919176824722', // digits only, used for call links
  emergencyNote: 'Dental emergency? Call or WhatsApp us - we are here when you need us.',
}

export const mapEmbedUrl = (query) => `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`
export const mapLinkUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const doctor = {
  name: 'Dr. S. M. Ameerdeen',
  title: 'BDS, General Dental Surgeon',
  experience: '22 Years of Experience',
}

export const pricingData = [
  { treatment: 'Dental Clip Treatment', tenure: '12 Months', emi: '\u20b9 4,200/month' },
  { treatment: 'Dental Clip Treatment', tenure: '9 Months', emi: '\u20b9 5,500/month' },
  { treatment: 'Dental Clip Treatment', tenure: '6 Months', emi: '\u20b9 11,000/month' },
  { treatment: 'Dental Implant Treatment', tenure: '6 Months', emi: '\u20b9 5,000/month' },
  { treatment: 'Dental Invisible Aligners (Invisalign)', tenure: '12 Months', emi: '\u20b9 10,000/month' },
  { treatment: 'Dental Invisible Aligners (Invisalign)', tenure: '9 Months', emi: '\u20b9 13,000/month' },
  { treatment: 'Dental Invisible Aligners (Invisalign)', tenure: '6 Months', emi: '\u20b9 20,000/month' },
  { treatment: 'Dental Veneers and Laminates (Single Tooth)', tenure: '6 Months', emi: '\u20b9 2,000/month' },
]

export const whatsappUrl = "https://wa.me/917824824722"

export const branches = [
  {
    name: "Kodambakkam",
    address: "OLD NO 16 NEW NO 8, Vellalar Street, Kodambakkam, Opposite to Vijaya Bank, Chennai, Tamil Nadu 600024",
    timings: ["Monday to Saturday: 9:00 AM - 9:00 PM", "Sunday: 9:00 AM - 1:00 PM"],
    phones: [
      { label: "91768 24722", href: "tel:+919176824722" },
      { label: "78248 24722", href: "tel:+917824824722" },
    ],
    whatsapp: "https://wa.me/917824824722",
    map: "https://www.google.com/maps/place/Metro+Dental+Clinic+KODAMBAKKAM/@13.0529614,80.219322,17z/data=!3m1!4b1!4m6!3m5!1s0x3a5266edbea3f995:0xddf6839888f10a81!8m2!3d13.0529614!4d80.219322!16s%2Fg%2F1tdk8hfh?entry=ttu&g_ep=EgoyMDI2MDQyOS4wIKXMDSoASAFQAw%3D%3D",
    embed: "https://www.google.com/maps?q=Metro%20Dental%20Clinic%20Kodambakkam%20Chennai&output=embed",
  },
  {
    name: "Mylapore",
    address: "127, Kutchery Rd, Vinayaka Nagar Colony, Mylapore, Chennai, Tamil Nadu 600004",
    timings: ["Monday to Saturday: 9:00 AM - 9:00 PM", "Sunday: 9:00 AM - 1:00 PM (By Appointment Only)"],
    phones: [
      { label: "91766 24722", href: "tel:+919176624722" },
      { label: "90945 72722", href: "tel:+919094572722" },
    ],
    whatsapp: "https://wa.me/919176624722",
    map: "https://www.google.com/maps/place/METRO+DENTAL+CLINIC/@13.0351433,79.9657059,11z/data=!4m6!3m5!1s0x3a526701909cf297:0x8060e401f5539d84!8m2!3d13.0351467!4d80.2705756!16s%2Fg%2F11lfjkmz9y?entry=ttu&g_ep=EgoyMDI2MDQyNy4wIKXMDSoASAFQAw%3D%3D",
    embed: "https://www.google.com/maps?q=Metro%20Dental%20Clinic%20Mylapore%20Chennai&output=embed",
  },
]

export const services = [
  { name: "Dental Checkup", image: "/images/Dental Checkup.png.jpg", description: "A thorough examination of your teeth, gums, and mouth to detect any early signs of dental issues and keep your oral health on track." },
  { name: "Dental Emergency Care", image: "/images/dental emergency.png", description: "Immediate attention for sudden dental pain, broken teeth, lost fillings, or any urgent oral health concern - we are here when you need us." },
  { name: "Digital Intra-Oral Scans", image: "/images/Digital intra oral scans.png", description: "High-resolution digital scanning of your mouth for precise diagnosis and treatment planning - no messy impressions, just accuracy." },
  { name: "Scaling & Polishing", image: "/images/Scaling & Polishing.-new.png", description: "Professional cleaning to remove plaque, tartar, and stains, leaving your teeth polished and your gums healthy." },
  { name: "Teeth Whitening", image: "/images/Scaling & Polishing.png", description: "Safe, effective teeth whitening treatments to brighten your smile by several shades - in-clinic and take-home options available." },
  { name: "Root Canal Treatment", image: "/images/Root Canal Treatment.png", description: "Pain-free root canal procedures to save infected or damaged teeth, performed with precision and patient comfort in mind." },
  { name: "Cavity Fillings", image: "/images/Cavity Fillings.png", description: "Tooth-colored composite fillings to restore cavities, protecting your tooth structure while blending naturally with your smile." },
  { name: "Cosmetic Fillings", image: "/images/Cosmetic Fillings new.png", description: "Aesthetic dental fillings that restore both function and appearance, crafted to match the natural color and contour of your teeth." },
  { name: "Advanced X-Rays: RVG, OPG, CBCT", image: "/images/xray-cbct pic.png", description: "State-of-the-art digital X-ray imaging for detailed diagnosis - minimal radiation, maximum diagnostic clarity." },
  { name: "Laminates & Veneers", image: "/images/Laminatesveneers.png", description: "Ultra-thin porcelain or composite shells bonded to the front of your teeth to correct shape, color, and alignment imperfections." },
  { name: "Crowns & Bridges", image: "/images/Dental Crowns & Bridges.png", description: "Custom-crafted crowns and bridges to restore damaged or missing teeth, rebuilding both function and a natural-looking smile." },
  { name: "Laser-Assisted Root Canal Treatment", image: "/images/Laser-Assisted Root Canal Treatment.png", description: "Root canal therapy enhanced with laser technology for greater precision, reduced discomfort, and faster healing. It's effectively painless& bloodless." },
  { name: "Laser Depigmentation", image: "/images/laser-depegmentation-1.png", description: "Laser treatment to remove dark spots and uneven pigmentation from the gums, restoring a naturally pink, healthy gum appearance." },
  { name: "Laser Crown Lengthening", image: "/images/lasercrownlengthening.jpg", description: "A minimally invasive laser procedure to reshape the gum line, exposing more of the tooth for aesthetic or restorative purposes." },
  { name: "Painless Laser Frenectomy", image: "/images/Laser Frenectomy.png", description: "Laser removal of a restrictive frenum (lip or tongue tie) with minimal discomfort, quick healing, and no sutures required." },
  { name: "Dental Implants", image: "/images/dental implants 2.png", description: "Permanent, natural-looking tooth replacements anchored into the jawbone - the gold standard for replacing missing teeth." },
  { name: "Orthodontic Treatments", image: "/images/Orthodontic Treatments.png", description: "Comprehensive braces and orthodontic solutions to correct misaligned teeth and bite issues for a healthier, straighter smile." },
  { name: "Invisible Aligners", image: "/images/Invisible Aligners.webp", description: "Clear, removable aligners that straighten your teeth discreetly - no wires, no brackets, just a confident smile in progress." },
  { name: "Dental Extraction", image: "/images/Dental Extraction.webp", description: "Safe and gentle tooth extractions performed under local anaesthesia, with post-procedure care guidance for smooth recovery." },
  { name: "Tooth Replacement - Removable & Fixed", image: "/images/Tooth Replacement - Removable & Fixed-new.png", description: "Full and partial dentures as well as fixed prosthetics to restore your complete smile and chewing function with comfort." },
  { name: "Teeth Splinting", image: "/images/Teeth Splinting.jpg", description: "Stabilization of loose teeth using a dental splint, protecting them from further mobility and preserving the natural dentition." },
]

export const featuredReviews = [
  { name: "Harish Raghav", treatment: "Metal Braces / Overbite", rating: 5, text: "Dr. Ameerdeen looked beyond just straightening teeth - he analyzed my jaw structure, bite mechanics, tongue posture, and facial proportions with precision and perfection. If you want real correction, not just cosmetic alignment - this is the orthodontist you want in your corner. Solid 5/5, highly recommended without hesitation." },
  { name: "Afshan", treatment: "General Visit", rating: 5, text: "A rarity in doctordom - a dedicated, honest, and sincere surgeon who even skips breakfast for work and continuity. We were lucky in getting treated by him and his team. Good luck to all." },
  { name: "Mohammed Ajmel", treatment: "Dental Checkup", rating: 5, text: "Excellent advice and treatment with friendliness and dedication. My family dentist since 15 years with fullest satisfaction. God bless him." },
  { name: "Deepika.V", treatment: "Invisible Braces", rating: 5, text: "The doctor treats all patients patiently. His kind words give us strength to bear the painful procedures during treatment." },
  { name: "NASSAR", treatment: "General Visit", rating: 5, text: "Good experienced dentist, polite and diagnoses the root cause quickly. All the staff and junior doctors are friendly." },
  { name: "SIVA M", treatment: "Root Canal Treatment", rating: 5, text: "I am always thoroughly impressed by Dr. Ameerdeen and his team's expertise, competent care, and kindness. The office staff is extremely welcoming and warm." },
]

export const testimonials = [
  { name: "Harish Raghav", treatment: "Metal Braces / Overbite", rating: 5, text: "Dr. Ameerdeen looked beyond just straightening teeth - he analyzed my jaw structure, bite mechanics, tongue posture, and facial proportions with precision and perfection. He measured my face from nose to chin, took calibrated photos, used a bite plate to unlock my deep bite, and placed each bracket manually and meticulously. I was amazed to see that jaw correction, facial balance, and long-term health were being prioritized just as much as aesthetics. Every step - from separators to molds, bite guard, and custom wire work - was explained, justified, and executed with sharp clinical awareness. If you want real correction, not just cosmetic alignment - this is the orthodontist you want in your corner. Solid 5/5. Highly recommended, without hesitation." },
  { name: "Afshan", treatment: "General Visit", rating: 5, text: "An rarity in doctordom - a dedicated dentist surgeon. An practicing Muslim, honest and sincere, who even skips his breakfast for work and continuity till job gets completed. He along with his whole team is groomed that way as performers. We were lucky in getting treated by him and team. Good luck to all." },
  { name: "Mohammed Ajmel", treatment: "Dental Checkup", rating: 5, text: "Excellent advice of Dr. S.M. Ameerdeen and his treatment with friendliness and dedication. My family dentist since 15 years with fullest satisfaction towards his valuable services. God bless him with more prosperity." },
  { name: "Saravana Kumar.G", treatment: "Teeth Whitening", rating: 5, text: "I visited many doctors, but he is very special for me. Because he speaks with friendliness, explains very well about our teeth condition." },
  { name: "RAGAVENDAR.N", treatment: "General Visit", rating: 4, text: "Wait time became inevitable since old customers prefer being attended to by Dr. Ameerdeen only, and though there are two more dentists to assist him, only new patients go to them." },
  { name: "Osborn Daniel", treatment: "Wisdom Tooth Extraction", rating: 5, text: "Very good treatment. Professional and quick to resolve the issues. Would definitely suggest visiting this doctor." },
  { name: "SRIMATHI.S", treatment: "Dental X-Ray", rating: 5, text: "My 1st time experience with a dentist was super satisfactory. He thoroughly examined me and explained the issue. Also guided me in oral care." },
  { name: "SIVA M", treatment: "Dental Fillings / RCT", rating: 5, text: "I am always thoroughly impressed by Dr. Ameerdeen and his team's expertise, competent care, and kindness during my appointments. The office staff is also extremely welcoming and warm." },
  { name: "Kondal Raj", treatment: "General Visit", rating: 5, text: "Very patient-friendly. Post treatment feel very much relaxed. Accessibility also very easy. Very caring and friendly doctor." },
  { name: "Deepika.V", treatment: "Invisible Braces", rating: 5, text: "The doctor is treating all the patients patiently. His kind words give us strength to bear the painful procedures during treatment." },
  { name: "NASSAR", treatment: "General Visit", rating: 5, text: "Good experienced dentist, polite and diagnoses the root cause quickly. All the staff and junior doctors are friendly." },
  { name: "Gurunathan.E", treatment: "Dental Fillings", rating: 5, text: "He is very friendly and very skilled. He explains very well and fixes the problem more efficiently. I wish him all the best for his good and dedicated services." },
  { name: "NASEEM KOKAN", treatment: "Dental Crowns", rating: 5, text: "The doctors and staff are so kind, caring, and thoughtful. They are really considerate of patients. Thank you everyone." },
  { name: "JOHN BRITTO", treatment: "General Visit", rating: 5, text: "Honestly it was a very good experience. Very caring and friendly. Appreciate your way of extracting the teeth. Very accommodating. As a whole I like the service. Keep it up." },
  { name: "KRISHNA GANESH.K", treatment: "General Visit", rating: 5, text: "Overall experience was good. No unwanted talks - he clearly identified and fixed the issue and given some suggestions to avoid these kinds of issues in the future." },
  { name: "Mahesh Kumar.G", treatment: "Ceramic Braces", rating: 5, text: "Got good treatment with sincere care. Appointment at our convenient time. My whole family takes treatment in this clinic." },
  { name: "MADURANI.C", treatment: "Dental Implants", rating: 5, text: "Excellent service. Doctor is very patient and friendly. Very much satisfied with implant treatment provided." },
  { name: "Sowmiya.M", treatment: "Teeth Whitening", rating: 5, text: "Really recommend for the satisfied treatment and the doctor's friendliness and the patience level." },
  { name: "SATCHIDAATHAN", treatment: "Dental Fillings", rating: 5, text: "Very systematically handled with patience. Doctor was very friendly and taking very good care of the patient." },
  { name: "Verified Patient", treatment: "Dental Fillings", rating: 5, text: "Very happy with the consultation!! Satisfied with the services. Glad the issue was addressed." },
  { name: "Verified Patient", treatment: "Dental Cleaning", rating: 5, text: "It was so nice to have treatment with Dr. Ameerdeen. Excellent treatment with so much care. Clean atmosphere, efficient staff." },
  { name: "Verified Patient", treatment: "Dental Fillings", rating: 5, text: "Dr. Amar who directly handled my problem was friendly and courteous and I enjoyed the treatment. I wish steady growth for this team of doctors." },
  { name: "Verified Patient", treatment: "Wisdom Teeth", rating: 5, text: "I've consistently felt reassured and at ease during my visits to this doctor since 2018. I underwent a root canal procedure, which initially worried me, but it was carried out smoothly, easing my fears." },
]

