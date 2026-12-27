INSERT INTO users (name, email, password_hash, role)
VALUES ('Campus Admin', 'admin@campus.edu', 'seed-only-not-a-real-password', 'organizer')
ON CONFLICT (email) DO NOTHING;

INSERT INTO events (title, description, venue, starts_at, capacity, organizer_id)
VALUES
  ('Hackathon Kickoff', '24-hour hackathon opening ceremony and team formation.', 'Main Auditorium', '2027-01-15 10:00+05:30', 200,
   (SELECT id FROM users WHERE email = 'admin@campus.edu')),
  ('Design Workshop', 'Hands-on UI design workshop with Figma.', 'Lab 3', '2027-01-18 14:00+05:30', 40,
   (SELECT id FROM users WHERE email = 'admin@campus.edu')),
  ('Cultural Fest Auditions', 'Auditions for dance, music and drama performances.', 'Open Amphitheatre', '2027-01-20 16:00+05:30', 100,
   (SELECT id FROM users WHERE email = 'admin@campus.edu'));