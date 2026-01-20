require('dotenv').config();
const mongoose = require('mongoose');
const Artist = require('../models/artist');
const Album = require('../models/album');
const Song = require('../models/song');
const Playlist = require('../models/playlist');
const User = require('../models/user');

async function seed(){
    try{
        console.log('Connecting to database...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to database.');

        
        await Artist.deleteMany({});
        await Album.deleteMany({});
        await Song.deleteMany({});
        await Playlist.deleteMany({});
        await User.deleteMany({});


        const artist = await Artist.create({
            name: 'Daft Punk',
            genre: 'Electronic',
            bio: 'French electronic music duo.'
        });

        console.log(`Created Artist: ${artist.name}`);

        const album = await Album.create({
            title: 'Discovery',
            releaseYear: 2001,
            artist: artist._id, // REFERENCING ID
            coverImage: 'https://example.com/cover.jpg'
        });

        console.log(`Created Album: ${album.title}`);

        const song = await Song.create({
            title: 'One More Time',
            duration: 320,
            album: album._id,  // REFERENCING ID
            artist: artist._id // REFERENCING ID
        });
        console.log(`Created Song: ${song.title}`);

        const user = await User.create({
      username: 'music_fan_01',
      email: 'fan@example.com',
      password: 'hashed_password_123' 
    });
    console.log(`Created User: ${user.username}`);

    // 6. Create a Playlist (Linked to User and containing Songs)
    const playlist = await Playlist.create({
      name: 'Gym Jams',
      owner: user._id,    // REFERENCING ID
      songs: [song._id], // ARRAY OF IDs
      description: 'High energy tracks'
    });
    console.log(`Created Playlist: ${playlist.name}`);

    console.log('✅ Seeding Complete!');
    process.exit(0);

    }
    catch(error){
        console.error('Seeding Failed:', error);
        process.exit(1);
    }


}

seed();