// Sample reviews with stock portraits. Replace them with real, approved client reviews.
const review = (id, name, location, rating, text, image, project) => ({ id, name, location, rating, text, image, project, published: true })

export const testimonials = [
  review('t1', 'Sarah Mitchell', 'New York, USA', 5, 'SOLANKI Studio turned our house into a dream home. The attention to detail is incredible!', 'client-1', 'Family residence'),
  review('t2', 'David Chen', 'Dubai, UAE', 5, 'Professional, creative and highly responsive. Highly recommended!', 'client-2', 'Modern Luxury Villa'),
  review('t3', 'Emma Wilson', 'London, UK', 5, 'A perfect blend of luxury and comfort. Truly amazing work!', 'client-3', 'Contemporary Residence'),
  review('t4', 'Robert Hale', 'Melbourne, Australia', 5, 'They asked what time we eat breakfast before they asked about budget. The kitchen table is in sun every morning.', 'client-4', 'Ironbark House'),
  review('t5', 'Clara Novak', 'Menorca, Spain', 4, 'I live overseas and could not be on site. The Friday reports were so clear that I missed nothing.', 'client-5', 'Casa Cala'),
  review('t6', 'Luca Moretti', 'London, UK', 5, 'We run a full dining room six nights a week. Nothing has chipped, and guests still photograph the screens.', 'client-6', 'Nocturne'),
]
