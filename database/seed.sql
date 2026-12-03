
USE webapp_db;

INSERT IGNORE INTO products (id, name, description, price, category, img, allergens) VALUES
  (1, 'Braciato', 'Manzo italiano, cheddar, cipolla caramellata, salsa affumicata', 12.90, 'Burger', 'braciato.jpg', 'Glutine, Sesamo, Latte, Uova'),
  (2, 'Doppio Fuoco', 'Doppio smash, provola, jalapeño, bacon croccante', 14.50, 'Burger', 'doppiofuoco.jpg', 'Glutine, Sesamo, Latte'),
  (3, 'Orto Smash', 'Burger vegetale, zucchine grigliate, rucola e crema alle erbe', 11.50, 'Burger', 'ortosmash.jpg', 'Glutine, Sesamo, Soia, Latte'),
  (4, 'Pollo Crunch', 'Pollo croccante, cavolo marinato, cetriolini e salsa ranch', 11.90, 'Chicken', 'pollocrunch.jpg', 'Glutine, Sesamo, Uova, Latte'),
  (5, 'Alette BBQ', 'Sei alette glassate alla BBQ, erba cipollina e lime', 8.90, 'Chicken', 'alettebbq.jpg', 'Soia, Senape'),
  (6, 'Patate Rustiche', 'Patate con buccia, paprika dolce e maionese al rosmarino', 5.50, 'Contorni', 'pataterustiche.jpg', 'Uova, Senape');

INSERT IGNORE INTO locations (id, name, address, city, postal_code, opening_hours) VALUES
  (1, 'Braci Torino Centro', 'Via della Piastra 12', 'Torino', '10121', 'Tutti i giorni 12:00-23:00'),
  (2, 'Braci Torino Vanchiglia', 'Corso dei Fuochi 48', 'Torino', '10124', 'Lun-Ven 12:00-22:30, Sab-Dom 12:00-23:30'),
  (3, 'Braci Milano Navigli', 'Alzaia del Burger 7', 'Milano', '20143', 'Tutti i giorni 12:00-24:00'),
  (4, 'Braci Roma Trastevere', 'Vicolo della Brace 3', 'Roma', '00153', 'Tutti i giorni 12:00-23:30'),
  (5, 'Braci Bologna Università', 'Via dello Smash 21', 'Bologna', '40126', 'Lun-Sab 11:30-23:00, Dom chiuso'),
  (6, 'Braci Firenze Santo Spirito', 'Piazza del Crunch 5', 'Firenze', '50125', 'Tutti i giorni 12:00-23:00');
