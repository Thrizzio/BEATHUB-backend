# BeatHub Backend

## Description

BeatHub Backend is a **MongoDB / Mongoose schema design** for a music streaming application. It models core entities such as artists, albums, songs, users, and playlists with a focus on clean relationships, data consistency, and scalable querying.

This backend design is intended to reflect real-world production practices used in modern music platforms.

## How to Run

1. Install dependencies:

   ```bash
   npm i
   ```

2. Set up your environment variables:

   * Create a `.env` file
   * Add your MongoDB connection string and required configuration

3. Seed the database:

   ```bash
   node scripts/seed.js
   ```

After running the seed script, your database will be populated with sample data for development and testing.
