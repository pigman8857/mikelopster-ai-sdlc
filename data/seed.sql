-- Schema and demo data for data/farmart.db. lib/db.ts runs this once, when the file is new.
-- To reseed, stop the server and delete data/farmart.db.
-- The ER diagram at public/mermaid.html is drawn by hand from this schema, so update it with any table change.
-- Names and prices came from the storefront mockup and are best guesses: the source screenshot is too blurry to read them exactly.
-- Rows are listed in display order, and queries sort by rowid.

CREATE TABLE categories (
  slug  TEXT PRIMARY KEY,
  name  TEXT NOT NULL,
  emoji TEXT NOT NULL
);

-- A product with stock is in Top Saver Today. collection picks the Best Seller or Just Landing row.
CREATE TABLE products (
  slug       TEXT PRIMARY KEY,
  brand      TEXT NOT NULL,
  name       TEXT NOT NULL,
  emoji      TEXT NOT NULL,
  category   TEXT REFERENCES categories (slug),
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 0 AND 5),
  reviews    INTEGER NOT NULL CHECK (reviews >= 0),
  unit       TEXT NOT NULL,
  price      REAL NOT NULL CHECK (price >= 0),
  was        REAL CHECK (was > price),
  collection TEXT CHECK (collection IN ('best-seller', 'just-landing')),
  sold       INTEGER CHECK (sold >= 0),
  stock      INTEGER CHECK (stock >= 1)
);

CREATE TABLE banners (
  kind  TEXT NOT NULL CHECK (kind IN ('slide', 'banner')),
  title TEXT NOT NULL,
  text  TEXT NOT NULL,
  emoji TEXT NOT NULL,
  alt   TEXT NOT NULL,
  href  TEXT NOT NULL
);

CREATE TABLE featured_brands (
  brand TEXT NOT NULL,
  title TEXT NOT NULL,
  emoji TEXT NOT NULL,
  color TEXT NOT NULL CHECK (color IN ('lilac', 'peach', 'blue', 'green')),
  href  TEXT NOT NULL
);

INSERT INTO categories VALUES
  ('fruits-vegetables', 'Fruits & Vegetables',    '🍊'),
  ('breads-sweets',     'Breads & Sweets',        '🥖'),
  ('frozen-seafoods',   'Frozen Seafoods',        '🦀'),
  ('raw-meats',         'Raw Meats',              '🥩'),
  ('wines-alcohol',     'Wines & Alcohol Drinks', '🍷'),
  ('coffees-teas',      'Coffees & Teas',         '☕️'),
  ('milks-dairies',     'Milks & Dairies',        '🥛'),
  ('pet-foods',         'Pet Foods',              '🐾');

INSERT INTO products (slug, brand, name, emoji, category, rating, reviews, unit, price, was, collection, sold, stock) VALUES
  -- Top Saver Today
  ('karlbecks-beer-24-pack',     'Brand Name', 'Karlbeck''s Beer 350ml x 24 Pieces',   '🍺', 'wines-alcohol',     5, 12, '24 pieces',        39.0,  NULL, NULL,           35,  50),
  ('british-beef-mince',         'Meat Brand', 'British Beef Mince (10% Fat)',         '🥩', 'raw-meats',         4,  8, '500g',             18.5,  22.5, NULL,           25, 100),
  ('farmhouse-soft-white',       'Farmart',    'Farmart Farmhouse Soft White',         '🍞', 'breads-sweets',     4,  5, '800g',             12.7,  NULL, NULL,            8,  20),
  ('blood-oranges',              'Brand Name', 'Blood Oranges, Sweet & Juicy',         '🍊', 'fruits-vegetables', 5,  9, '1kg',              12.2,  NULL, NULL,           65, 100),
  ('organic-hass-avocado',       'Farmart',    'Organic Hass Avocado',                 '🥑', 'fruits-vegetables', 4,  6, '2 pieces',          6.9,  NULL, NULL,           20,  50),
  -- Best Seller
  ('tuna-steak-marinated',       'Brand Name', 'Tuna Steak Marinated',                 '🐟', 'frozen-seafoods',   5, 11, '1kg',              18.2,  NULL, 'best-seller',  NULL, NULL),
  ('british-beef-mince-upgrade', 'Farmart',    'British Beef Mince Upgrade (10% Fat)', '🥓', 'raw-meats',         5,  6, '500g',             39.0,  NULL, 'best-seller',  NULL, NULL),
  ('us-yellow-melon',            'MartFury',   'US Yellow Melon Yellow',               '🍋', 'fruits-vegetables', 5, 12, '1pc',               5.9,   8.1, 'best-seller',  NULL, NULL),
  ('spiced-snacks-variety-pack', 'Farmart',    'Spiced Snacks 6 Variety Pack',         '🍟', NULL,                4,  3, '150g',             12.3,  17.5, 'best-seller',  NULL, NULL),
  ('chestnut-coffee',            'Farmart',    'Chestnut Coffee',                      '☕️', 'coffees-teas',      5, 14, 'Fully sugar-free', 28.0,  NULL, 'best-seller',  NULL, NULL),
  ('canned-rice-with-tofu',      'Brand Name', 'Canned Rice With Tofu',                '🍛', NULL,                5, 12, '1 box',            12.14, 16.5, 'best-seller',  NULL, NULL),
  ('whole-fresh-milk',           'Farmart',    'Whole Fresh Milk',                     '🥛', 'milks-dairies',     4,  7, '1L',                3.4,  NULL, 'best-seller',  NULL, NULL),
  ('salmon-cat-food',            'MartFury',   'Salmon Cat Food',                      '🐈', 'pet-foods',         4,  5, '400g',              7.5,  NULL, 'best-seller',  NULL, NULL),
  -- Just Landing
  ('sliced-ham-platter',         'Farmart',    'Sliced Ham Platter',                   '🍖', 'raw-meats',         5,  4, '300g',             14.5,  NULL, 'just-landing', NULL, NULL),
  ('ready-meal-lasagne',         'Farmart',    'Ready Meal Lasagne',                   '🍱', NULL,                4,  9, '400g',              8.2,  NULL, 'just-landing', NULL, NULL),
  ('craft-lager-bottle',         'Brand Name', 'Craft Lager Bottle',                   '🍾', 'wines-alcohol',     4,  3, '330ml',             4.5,  NULL, 'just-landing', NULL, NULL),
  ('wild-flower-honey',          'Brand Name', 'Wild Flower Honey',                    '🍯', NULL,                5, 15, '250g',              9.9,  12.5, 'just-landing', NULL, NULL),
  ('dairy-cream-carton',         'Farmart',    'Dairy Cream Carton',                   '🧈', 'milks-dairies',     4,  5, '500ml',             5.1,  NULL, 'just-landing', NULL, NULL),
  ('crunchy-pet-biscuits',       'MartFury',   'Crunchy Pet Biscuits',                 '🦴', 'pet-foods',         5,  2, '2kg',              11.0,  NULL, 'just-landing', NULL, NULL),
  ('atlantic-salmon-fillet',     'Farmart',    'Atlantic Salmon Fillet',               '🐟', 'frozen-seafoods',   5,  8, '400g',             16.4,  19.9, 'just-landing', NULL, NULL),
  ('ground-coffee-beans',        'Brand Name', 'Ground Coffee Beans',                  '☕️', 'coffees-teas',      5, 10, '250g',             13.5,  NULL, 'just-landing', NULL, NULL),
  ('crisp-red-apples',           'Farmart',    'Crisp Red Apples',                     '🍎', 'fruits-vegetables', 4,  6, '1kg',               4.2,  NULL, 'just-landing', NULL, NULL);

INSERT INTO banners VALUES
  ('slide',  'Active Summer With Juice Milk 300ml', 'New arrivals with natural fruits, juice, milks, essential for summer.', '🧃', 'Juice carton', '#best'),
  ('slide',  'Fresh Fruit Delivered Every Morning', 'Picked at dawn and at your door the same day.',                         '🍊', 'Oranges',      '#best'),
  ('banner', '20% SALE OFF',                        'Synthetic seeds' || char(10) || 'Net 2.0 OZ',                            '🥡', 'Food box',     '#saver');

INSERT INTO featured_brands VALUES
  ('Snackworks', 'New Snacks Release',                 '🍿', 'lilac', '#'),
  ('Tea Joy',    'Happy Tea 100% Organic. From $29.9', '🍵', 'peach', '#'),
  ('Soda Brand', 'Soda Can Box 24 Pieces - 30% OFF',   '🥫', 'blue',  '#'),
  ('Farmart',    'Fresh Meat Sausage. BUY 2 GET 1!',   '🌭', 'green', '#');
